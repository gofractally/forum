# UI checks

The Tests view runs all 61 browser cases from this repository. These cover the UI logic and rendering with a local host substitute. Run integration tests separately for transactions and authenticated access.

PsiDE supplies strict TypeScript and its platform declarations. With the SDK path in `PSIDE_SDK`, use this from the project root to check the UI and validate the API annotations against a completed build.

```sh
node tools/check.mjs "$PSIDE_SDK" /path/to/build
```

Omit the output path to run just the type check. The checker loads the same project files as PsiDE. Documentation checks require `schema/forum.json` and `schema/forum-rpc.json` from the build.

## Preview without a chain

From the platform workspace run `yarn workspace @psibase/forum-ui dev` and open
the local address with `?fixture=1`. The preview uses Alice by default. Set
`?fixture=1&as=bob` to preview another user or `?fixture=1&as=` for a guest.
The tab keeps this choice while navigating. Use `?fixture=0` to return to
Supervisor. Only the development server substitutes `tests/preview.ts`.
The fixture has sample data and cannot exercise authorization.

## Updating dependencies

Normal builds use the committed UI, modules, declarations and CSS. To refresh them after changing Tailwind classes or package versions, use a maintenance checkout with Node and npm.

```sh
cd tools/ui
npm ci --ignore-scripts
node prepare.mjs
node prepare.mjs --check
```

Review changes to the lockfile, licenses and generated files before committing. Keep node_modules outside published project archives.

### Optional concurrent device test

The two real Forum plugin instances share a disposable IndexedDB through the Supervisor sources under test. The network and notification sequence are fixtures. The test holds one device write until the other commits, in both possible orders. Run with Node 22.18+, WebKit and Chromium after building the Forum package. Install the dependencies of the Supervisor checkout first. Use the same broker as the client kit.

```sh
export SUPERVISOR_UI="$PSIBASE/packages/user/Supervisor/ui"
export PLAYWRIGHT_CORE=/directory/containing/node_modules
export BROKER="$PSIDE_SDK/sdk/supervisor.wasm"
export PLUGIN="$FORUM_BUILD/client/client-plugin.wasm"
node --require "$PSIBASE/.pnp.cjs" tools/device/run.mts
```

### Platform integration tests

The platform workspace uses these same sources. Its Vitest adapter runs the
browser-independent cases under Node. Run the terminal view tests from the
platform root after fetching Forum and preparing the Rust workspace.

```sh
cargo test --manifest-path packages/user/Cargo.toml -p forum-cli-view --test screen
```

The live quote test needs a disposable HTTPS development chain with Forum, Home,
Vault and invitations enabled. It creates two accounts and posts test content.
Set `PSIBASE_SOURCE` to the platform checkout for its first-contact and passkey
helpers, `PSIBASE_HOST` to the chain host and `PSIBASE_CA` to the local CA
directory. Use the directory containing `node_modules/playwright-core` for
`PLAYWRIGHT_CORE`. From the Forum checkout run the following with the chain's
HTTPS port.

```sh
WALK_BROWSER=webkit node e2e/quote.mjs "$PORT"
WALK_BROWSER=chromium node e2e/quote.mjs "$PORT"
```

Both runs exercise desktop and phone-sized windows. The WebKit fixture uses
software passkeys. The device race test above needs only its local fixtures.
