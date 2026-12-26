// Optional integration test. See tools/README.md for the build inputs.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

function parameter(name: string) {
    const value = process.env[name];
    if (!value) throw new Error("Set " + name + " before running this test");
    return resolve(value);
}

const ui = parameter("SUPERVISOR_UI");
const load = createRequire(resolve(ui, "package.json"));
const playwright = createRequire(resolve(parameter("PLAYWRIGHT_CORE"), "package.json"))("playwright-core") as typeof import("playwright-core");
const { build } = createRequire(load.resolve("vite"))("esbuild");
const { outputFiles } = await build({
    absWorkingDir: ui,
    entryPoints: [fileURLToPath(new URL("fixture.mts", import.meta.url))],
    alias: {
        "@supervisor": resolve(ui, "src"),
        "@common": resolve(ui, "../../CommonApi/common/packages/common-lib/src"),
    },
    platform: "browser", format: "esm", bundle: true, write: false,
});
const files = new Map<string, {contentType: string; body: string | Buffer}>([
    ["/", { contentType: "text/html", body: '<script type="module" src="/fixture.js"></script>' }],
    ["/fixture.js", { contentType: "text/javascript", body: outputFiles[0].text }],
    ["/broker.wasm", { contentType: "application/wasm", body: readFileSync(parameter("BROKER")) }],
    ["/plugin.wasm", { contentType: "application/wasm", body: readFileSync(parameter("PLUGIN")) }],
]);
const failures: string[] = [];
for (const engine of [playwright.webkit, playwright.chromium]) {
    const browser = await engine.launch();
    try {
        const page = await browser.newPage();
        await page.route("**/*", (route) => {
            const response = files.get(new URL(route.request().url()).pathname);
            return response ? route.fulfill(response) : route.abort();
        });
        await page.goto("https://supervisor.test/");
        const rows = await page.evaluate(() => Promise.race([
            window.run(),
            new Promise<never>((_, reject) => setTimeout(() => reject(Error("Forum did not answer")), 15000)),
        ]));
        assert.equal(rows.length, 4);
        for (const row of rows) {
            console.log(engine.name(), JSON.stringify(row));
            if (row.kept !== (row.first > row.delayed))
                failures.push(engine.name() + " " + row.table + " should keep the higher mark");
        }
    } finally {
        await browser.close();
    }
}
assert.deepEqual(failures, []);
