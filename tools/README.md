# UI checks

The Tests view runs all 60 browser cases from this repository. These cover the UI logic and rendering with a local host substitute. Run integration tests separately for transactions and authenticated access.

PsiDE supplies strict TypeScript and its platform declarations. With the SDK path in `PSIDE_SDK`, use this from the project root to check the UI and validate the API annotations against a completed build.

```sh
node tools/check.mjs "$PSIDE_SDK" /path/to/build
```

Omit the output path to run just the type check. The checker loads the same project files as PsiDE. Documentation checks require `schema/forum.json` and `schema/forum-rpc.json` from the build.

## Updating dependencies

Normal builds use the committed UI, modules, declarations and CSS. To refresh them after changing Tailwind classes or package versions, use a maintenance checkout with Node and npm.

```sh
cd tools/ui
npm ci --ignore-scripts
node prepare.mjs
node prepare.mjs --check
```

Review changes to the lockfile, licenses and generated files before committing. Keep node_modules outside published project archives.
