import { suite } from "../spec";
import { reportPath } from "../../ui/src/lib/moderation";
import shell from "../../site/index.html?raw";
import styles from "../../ui/src/forum.css?raw";
import plugin from "../../rust/forum-client-plugin/src/lib.rs?raw";

const { describe, expect, it } = suite("lib/moderation");

describe("report evidence", () => {
    const here = {
        base: "/c/cats",
        community: { members_only: false },
        category: (id: number) => id === 1 ? { staff_only: false } : id === 2 ? { staff_only: true } : undefined,
    };
    const topic = { id: 9, category: 1, unlisted: false };
    const post = { number: 7, hidden: false, deleted: false, unreadable: false };

    it("uses the canonical Forum route for a public topic or post", () => {
        expect(reportPath(here, topic)).toBe("/c/cats/t/9");
        expect(reportPath(here, topic, post)).toBe("/c/cats/t/9/7");
    });
    it("withholds links for private communities, unlisted topics and staff or unknown categories", () => {
        expect(reportPath({ ...here, community: { members_only: true } }, topic, post)).toBeUndefined();
        expect(reportPath(here, { ...topic, unlisted: true }, post)).toBeUndefined();
        for (const category of [2, 3]) {
            expect(reportPath(here, { ...topic, category })).toBeUndefined();
            expect(reportPath(here, { ...topic, category }, post)).toBeUndefined();
        }
    });
    it("withholds even a public topic's post link for hidden, deleted or unreadable text", () => {
        for (const key of ["hidden", "deleted", "unreadable"]) {
            expect(reportPath(here, topic, { ...post, [key]: true })).toBeUndefined();
        }
    });
});

describe("view filters", () => {
    it("loads the network's shared assets once", () => {
        const page = new DOMParser().parseFromString(shell, "text/html");
        for (const script of ["civility", "veil"]) {
            expect(page.querySelectorAll(`script[defer][src="/common/${script}.js"]`)).toHaveLength(1);
        }
        expect(page.querySelectorAll('link[rel="stylesheet"][href="/common/civility.css"]')).toHaveLength(1);
        expect(page.querySelectorAll('script[defer][src="/civility-post.js"]')).toHaveLength(1);
        expect(page.querySelectorAll('link[rel="stylesheet"][href="/civility-post.css"]')).toHaveLength(1);
    });
    it("keeps avatars concealed until Veil explicitly clears them", () => {
        const style = document.createElement("style");
        style.textContent = styles;
        const picture = document.createElement("img");
        picture.className = "forum-avatar";
        document.body.append(style, picture);
        try {
            expect(getComputedStyle(picture).visibility).toBe("hidden");
            for (const state of ["checking", "blocked", "unavailable", "pass"]) {
                picture.dataset.veilStatus = state;
                expect(getComputedStyle(picture).visibility).toBe(state === "pass" ? "visible" : "hidden");
            }
        } finally {
            picture.remove();
            style.remove();
        }
    });
});

// These are wiring checks. The ordinary UI fixture intentionally has no
// Supervisor and must never be given the user's real moderation settings.
describe("outgoing plugin commands", () => {
    for (const [method, scope] of Object.entries({
        create_community: "community", set_meta: "community", set_category: "category",
        new_topic: "post", reply: "post", edit_post: "post", edit_topic: "title",
    })) {
        it(`${method} propagates a failed ${scope} check before submitting`, () => {
            const body = plugin.split("async fn " + method + "(")[1]?.split("async fn ")[0] ?? "";
            const send = body.indexOf("act(");
            expect(send).toBeGreaterThan(0);
            expect(body.slice(0, send)).toMatch(new RegExp(`civility::before\\(\\s*"${scope}",[^;]+\\.await\\?;`));
        });
    }
});
