# Forum

Communities: topics, replies, likes, and the people who keep them.

Build the community service and client with the pinned Markdown parser and sanitizer.

## Work in PsiDE

1. In **Open from GitHub**, choose **gofractally/forum** on `main` or open this directory. Use the SDK version in [pside.lock](pside.lock).
2. Choose **Tests** → **Run all** or run `psidk test .` from this checkout. Both runners use [tests/suite.json](tests/suite.json) and local fixtures. Use `psidk test . --list` for exact names to pass to `--suite` or `--case`.
3. Review the pinned service interfaces in **Dependencies**. Build the web view and the Rust targets in [app.toml](app.toml) together. A successful build includes the service schemas, documentation, source snapshot and module digests.
4. Use a disposable development chain for integration tests. Review @forum and all its companion accounts in [network.json](network.json) before approving installation.

## Check the target network

Set `NETWORK_SCHEMAS` to the folder containing the target network's service schemas and run both checks before deployment.

```sh
psidk deps check . --source "$NETWORK_SCHEMAS"
psidk deps check providers --source "$NETWORK_SCHEMAS"
```

The base SDK checks Accounts, HTTP and Profiles. The separate [provider lock](providers/dependencies.lock) checks the target Transact service's `currentBlock` response. Its producer authorization field changed after the SDK snapshot. Forum reads only the block's time with the same PSSZ accessor as Chat. Deploy the Forum build, keeping the provider check with the sources.

## Personal moderation in Home

Install Civility and Veil with the matching Common API and Supervisor. Forum needs the network’s same-origin `/common/civility.js`, `/common/civility.css`, `/common/common-lib.js`, `/common/veil.js` and Veil worker and model assets. The SDK builds without these runtime files.

- **Before publishing**, Forum’s client plugin checks new topics, replies, edits and community and category text through Civility. Civility pauses flagged drafts with a reason. Choose **Reconsider** to keep editing or **Post anyway** for that one action. This has no effect on anyone’s reading filters.
- **When reading**, each user’s policy applies independently to posts, reply previews, topic titles, profile text and community and category descriptions. Optional or unchecked text requires a reveal. Hidden text cannot be revealed. A report opens a private draft in Civility. In the terminal, F7 refreshes checks and F8 toggles optional or unchecked text.
- **Profile pictures** stay hidden until Veil clears them locally. Forum has no image upload action. Profiles handles uploads.

Civility compares local model scores with three example filters. **Some** means the stricter example could filter the draft, **many** includes the standard thresholds, and **most** includes a more permissive setting. These estimates use no recipient data. A personal rule can also trigger a warning. If the classifier is unavailable, the web view gives an advisory and the command can still continue. The confirmation expires after one minute and applies only to the current draft and account. **Learn more** opens Civility in Home.

These checks run in the client. Stored posts, direct service calls and raw query responses retain their original content. Choosing a remote provider in Civility may send checked text to that provider, including private community prose.

## Reproduce the build

Install the [PsiSDK](https://github.com/gofractally/psisdk) matching [pside.lock](pside.lock) and put `psidk` on your PATH. Choose a fresh output directory outside the checkout.

```sh
psidk deps check .
psidk build . --profile release --out ../forum-build
psidk verify ../forum-build
```

## Source and maintenance

* [API and service documentation](docs/API.md)
* [Browser development](tools/README.md)
* [Rust service and client sources](rust)
* [App Store listing](appstore/listing.md)

Make changes and run the tests in this repository. A platform release selects a reviewed commit and package digest independently of the latest development branch.
