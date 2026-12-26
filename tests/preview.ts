// The Vite development server substitutes this for ui/src/forum-session.ts.
// Keep an explicit demo identity during navigation in this tab.
import { loadPlugin as loadInstalled, type ForumPlugin } from "../ui/src/plugin";

const query = new URLSearchParams(window.location.search);
const key = "forum-fixture";
if (query.has("fixture")) {
    if (query.get("fixture") === "0") sessionStorage.removeItem(key);
    else sessionStorage.setItem(key, query.get("as") ?? sessionStorage.getItem(key) ?? "alice");
}
const user = sessionStorage.getItem(key);

export const accountMenuAvailable = user === null;
export const loadPlugin = async (): Promise<ForumPlugin> =>
    user === null ? loadInstalled() : (await import("./fixture")).fixturePlugin(user);
