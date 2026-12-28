import { suite } from "../spec";
const { describe, expect, it } = suite("lib/own-chrome");

import { isInlineDocument, ownChrome, ownHeader } from "../../ui/src/lib/own-chrome";

describe("what of the account Forum's page draws itself", () => {
    it("on a page of its own: the account's menu, or Sign in for a visitor; nothing until it is known", () => {
        expect(ownChrome(undefined, true)).toBe("none");
        expect(ownChrome("alice", true)).toBe("menu");
        expect(ownChrome("", true)).toBe("sign-in");
    });
    it("INSIDE THE DOCK (any frame) IT NEVER OFFERS ITS OWN SIGN IN: the account and its rounds are the dock's", () => {
        expect(ownChrome("", false)).toBe("none");
        expect(ownChrome(undefined, false)).toBe("none");
        // (The menu marks itself hidden in the dock; it is what an account's page shows on other parents.)
        expect(ownChrome("alice", false)).toBe("menu");
    });
});

describe("whether Forum's page draws a header of its own", () => {
    it("at the top of its own tab it does; in a frame (the dock) it draws none: the one bar is the dock's", () => {
        expect(ownHeader(true)).toBe(true);
        expect(ownHeader(false)).toBe(false);
    });
});

describe("inline documents", () => {
    it("reserves the Home prompt for about:srcdoc, leaving real pages and paths alone", () => {
        expect(isInlineDocument(new URL("about:srcdoc"))).toBe(true);
        expect(isInlineDocument(new URL("about:blank"))).toBe(false);
        expect(isInlineDocument(new URL("https://app.example/srcdoc?next=about:srcdoc"))).toBe(false);
    });
});
