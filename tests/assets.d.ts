// PsiDE compiles these fixture imports into the test frame.
declare module "*?bytes" {
    const bytes: Uint8Array<ArrayBuffer>;
    export default bytes;
}
declare module "*?raw" {
    const source: string;
    export default source;
}
