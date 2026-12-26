// "Start a community" on a phone: the way on is in view, and the colours are a choice, not buttons.
import { suite } from "../spec";
const { describe, expect, it } = suite("lib/community-form");

import form from "../../ui/src/components/community-form.tsx?raw";
import page from "../../ui/src/pages/new-community.tsx?raw";

describe("the colours of a community's icon", () => {
    const picker = form.slice(form.indexOf("export const HuePicker"), form.indexOf("export const MetaFields"));
    it("are radios in one group, each a small round dot: none is a button", () => {
        expect(picker).not.toContain("<button");
        expect(picker).toContain('role="radiogroup"');
        expect(picker).toMatch(/<input type="radio" name=\{name\} className="sr-only" checked=\{h === hue\} onChange=\{\(\) => onChange\(h\)\}/);
        expect(picker).toMatch(/<span aria-hidden className="size-\[18px\] rounded-full"/);
    });
    it("the chosen one is ringed, and only it", () => {
        expect(picker).toContain('h === hue && "border-foreground"');
    });
});

describe("Start a community", () => {
    it("keeps Cancel and Create community at the foot of the window, over the form", () => {
        const bar = page.slice(page.indexOf('data-testid="create-bar"') - 200, page.lastIndexOf("</Page>"));
        expect(bar).toMatch(/className="bg-background sticky bottom-0 [^"]*" data-testid="create-bar"/);
        expect(bar).toContain('"Create community"');
        expect(bar).toContain("Cancel");
    });
});
