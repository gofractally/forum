// Optional integration fixture bundled with the host under test. The ready
// plugin, broker, table calls and IndexedDB are real. The network is absent.
import { ClientHost, type HostDeps, type Channel, type Payload } from "@supervisor/host/host";
import { memorySubscribed } from "@supervisor/host/subscribed";
import { createTableStore, indexedDbBackend } from "@supervisor/host/tables";
import { socketCodec } from "@supervisor/host/codec";
import { accountNumberFromString } from "@common/account-number";

const wasm = (name: string) => WebAssembly.compileStreaming(fetch("/" + name + ".wasm"));
const broker = wasm("broker"), plugin = wasm("plugin");

async function start(user: string, newest: number, beforeWrite?: () => Promise<void>) {
    const chain = "c0ffee";
    const backend = indexedDbBackend(chain, user);
    const tables = createTableStore(user, backend);
    const write = tables.apply;
    let attempts = 0;
    tables.apply = async (app, writes) => {
        if (++attempts === 1 && beforeWrite) await beforeWrite();
        return write(app, writes);
    };
    const host = new ClientHost({
        user, chain, tables, session: 1, token: () => undefined,
        socket: { accountNumber: accountNumberFromString, connect: () => ({ close() {}, readyState: 0 }), codec: socketCodec },
        broker: () => broker, loadPlugin: async (app: string) => app === "forum" ? plugin : undefined,
        subscribed: memorySubscribed(), now: () => Date.now(), log: console.log,
        setTimeout: (run: () => void, ms: number) => setTimeout(run, ms),
        clearTimeout: (handle: number) => clearTimeout(handle),
        read: async () => ({
            body: new TextEncoder().encode(JSON.stringify({ data: { n3: { edges: [{ node: { seq: newest } }] } } })),
            block: 1,
        }),
    } as unknown as HostDeps);
    const live = Promise.withResolvers<void>();
    const listeners = new Map<number, (p: Extract<Payload, { kind: "reply" }>) => void>();
    const channel: Channel = { app: "forum", send: (p) => {
        if (p.kind === "state" && p.state.status === "live") live.resolve();
        if (p.kind === "state" && p.state.status === "stale") live.reject(Error(p.state.reason));
        if (p.kind === "reply") listeners.get(p.id)?.(p);
    }};
    host.attach(channel);
    await live.promise;
    let id = 0;
    return {
        call(method: string, args: object): Promise<unknown> {
            return new Promise((resolve, reject) => {
                const next = ++id;
                listeners.set(next, (p) => {
                    listeners.delete(next);
                    if (p.ok) resolve(JSON.parse(p.json));
                    else reject(Error(method + " " + JSON.stringify(p)));
                });
                host.call(channel, next, method, JSON.stringify(args));
            });
        },
        async saved(table: string) {
            const rows = await backend("forum", table).rows();
            if (rows.length !== 1) throw Error("expected one saved mark");
            return rows[0][1];
        },
        attempts: () => attempts,
        close() { host.detach(channel); host.end(); },
    };
}

// Pause the first host after its read. The second host commits before
// it resumes. Check both orderings with an independent user per run.
async function race(user: string, table: "ReadMark" | "Seen", delayed: number, first: number) {
    const waiting = Promise.withResolvers<void>(), resume = Promise.withResolvers<void>();
    const a = await start(user, delayed, () => { waiting.resolve(); return resume.promise; });
    const b = await start(user, first);
    const advance = (h: typeof a, post: number) => table === "ReadMark"
        ? h.call("mark_read", { community: 3, topic: 1, post })
        : h.call("mark_seen", { community: 3 });
    try {
        const pending = advance(a, delayed);
        await Promise.race([waiting.promise, pending.then(() => { throw Error("expected a pending write"); })]);
        await advance(b, first);
        const saved = await b.saved(table);
        resume.resolve();
        await pending;
        const kept = saved === await b.saved(table);
        return { table, delayed, first, kept, attempts: a.attempts() };
    } finally {
        resume.resolve();
        a.close();
        b.close();
    }
}

async function run() {
    const results = [];
    for (const table of ["ReadMark", "Seen"] as const) {
        results.push(await race("alice", table, 3, 9));
        results.push(await race("bob", table, 9, 3));
    }
    return results;
}
declare global { interface Window { run: typeof run } }
window.run = run;
