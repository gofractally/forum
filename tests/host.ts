// What the unit tests have in place of the supervisor's library (which
// needs a browser to be loaded at all): its name for the plugin, and
// nothing behind it. No test calls the plugin.
export const clientPlugin = (): never => {
    throw new Error("the unit tests have no plugin");
};

// (What is plain arithmetic on an address is the library's own, from its source: a test of a link Forum hands out is
// a test of the address a person gets.)
const DOCK_APP = "home";
export const appAddressInDock = (path: string, hash = "", at: { protocol: string; host: string } = window.location): string => {
    const host = at.host;
    const app = host.slice(0, host.indexOf("."));
    const after = hash.replace(/^#/, "");
    return `${at.protocol}//${DOCK_APP}.${host.slice(host.indexOf(".") + 1)}/@${app}${path.startsWith("/") ? path : `/${path}`}${after ? `#${after}` : ""}`;
};
