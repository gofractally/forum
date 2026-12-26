import { suite } from "../spec";
const { describe, expect, it } = suite("lib/quiet");

import { WORDS_A_MANAGER_READS } from "../../ui/common/quiet-field";
import { INVITE_WORDS, MENTION_WORDS, NEW_OWNER_WORDS, quietProps } from "../../ui/src/lib/quiet";

import css from "../../ui/src/forum.css?raw";
import members from "../../ui/src/pages/members.tsx?raw";
import settings from "../../ui/src/pages/settings.tsx?raw";
import composer from "../../ui/src/components/composer.tsx?raw";
const fields: Record<string, string> = {
    "../pages/members.tsx": members,
    "../forum.css": css,
    "../pages/settings.tsx": settings,
    "../components/composer.tsx": composer,
};
const read = (path: string) => fields[path];
/** Every `<Input …/>` of a source, as written. */
const inputs = (source: string) => [...source.matchAll(/<Input\b[\s\S]*?\/>/g)].map((match) => match[0]);

describe("Forum's fields that take somebody's name", () => {
    it("say nothing a password manager takes for a sign-in, and each placeholder is an example", () => {
        for (const words of [INVITE_WORDS, NEW_OWNER_WORDS, MENTION_WORDS]) {
            const props = quietProps(words);
            expect(props.placeholder).toBe("alice");
            expect(props.name).toBeUndefined();
            expect(props.id).toBeUndefined();
            expect(props.autoComplete).toBe("off");
            expect(props.autoCorrect).toBe("off");
            expect(props.autoCapitalize).toBe("none");
            expect(props.spellCheck).toBe(false);
            expect(props["aria-label"]).toBeTruthy();
            for (const word of [props.placeholder, props["aria-label"]]) expect(word).not.toMatch(WORDS_A_MANAGER_READS);
        }
    });

    it.each([
        ["../pages/members.tsx", "INVITE_WORDS"],
        ["../pages/settings.tsx", "NEW_OWNER_WORDS"],
        ["../components/composer.tsx", "MENTION_WORDS"],
    ])("%s: the field is made with %s, given last, and has no words of its own", (path, words) => {
        const made = inputs(read(path)).filter((input) => input.includes("quietProps("));
        expect(made).toHaveLength(1);
        expect(made[0].replace(/\s*\/>$/, "").endsWith(`{...quietProps(${words})}`)).toBe(true);
        expect(made[0]).not.toMatch(/placeholder=|name=|\bid=|autoComplete=|aria-label=/);
    });

    it("no field of Forum's describes itself in a manager's words", () => {
        for (const path of ["../pages/members.tsx", "../pages/settings.tsx", "../components/composer.tsx"])
            for (const input of inputs(read(path))) for (const said of input.matchAll(/(?:placeholder|aria-label|name|id)="([^"]*)"/g)) expect(said[1], `${path}: ${said[0]}`).not.toMatch(WORDS_A_MANAGER_READS);
    });

    it("keeps fields at 16px on narrow and coarse-pointer displays", () => {
        expect(css).toMatch(/@media \(max-width: 767px\),\s*\(pointer: coarse\)\s*\{\s*input,\s*textarea,\s*select\s*\{\s*font-size: 16px;/);
    });

    it("have Safari's own buttons hidden in them", () => {
        expect(read("../forum.css")).toMatch(/input\[data-form-type="other"\]::-webkit-credentials-auto-fill-button,\s*input\[data-form-type="other"\]::-webkit-contacts-auto-fill-button \{[^}]*display: none !important/);
    });
});
