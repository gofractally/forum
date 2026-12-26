# Forum API

## Choosing an interface

Home hosts Forum's client plugin. Start with its [typed interface](../rust/forum-client-api/src/lib.rs) to read, compose or moderate as a user. For clients that issue signed actions directly, [forum.rs](forum.rs) describes the on-chain parameters, bounds, permissions and return values for all 28 actions. [forum-rpc.rs](forum-rpc.rs) covers the HTTP dispatcher on `forum+1`. These two annotation files are inputs to PsiDE's documentation generator. The service implementation lives in [rust/forum](../rust/forum/src/lib.rs).

## Queries

Fetch `GET /pql-schema` on the Forum origin, compile a selection against that schema, and send the compiled bytes to `POST /pql`. Decode the PSSZ reply with the same schema. The [query schema](../rust/r-forum/query.graphql) gives fields, arguments, nullability and connection types. For example, compile this selection for a known slug before posting.

```graphql
{ community(slug: "gardening") { id name } }
```

- Discover communities with `communities`, `community` or `communityById`. Metadata and counts are public. Access to content can require membership.
- Use `categories`, `pinned`, `topics`, `topic`, `posts` and `likes` for discussion. A changed `pulse` indicates that the client should refresh its current selections.
- Find people with `members`, `staff`, `member` and `memberPosts`. Only the signed-in user may read their `membership`, `myCommunities` and `notifications`. Only staff may read `reviewQueue` and `staffLog`.
- Page through connections using `first` with `after` or `last` with `before`. Reuse cursors from the same connection and filters. Categories and pins are bounded to 32 and 8 respectively.

Only the platform HTTP server may invoke `serveSys`. Forum accepts the session identity only on its own host with no `X-Psibase-Via` header. Otherwise the caller receives public data. A denied selection can be null with a field error. Check those errors before displaying an empty state. Paths outside PQL resolve against the site folder.

## Client plugin

The `forum` interface exposes `login` and `card` to the host. Reads correspond to the query collections. The `community` method combines a slug lookup with related details. `person` looks up Profiles. Pass post texts, the topic URL and known authors to `render` to obtain sanitized HTML in input order. Keep the author mapping from the service so a quoted name cannot impersonate someone.

`mark_read`, `mark_seen`, `save_draft` and `draft` are device-local. Draft topic 0 means a new topic. Save empty text to remove it.

Write methods generally return a transaction ID. Use the plugin's snake_case signatures. For example, `new_topic(community, category, title, text)` takes text and handles encoding. `reply` accepts a target post number or 0 for a general reply. The service IDs returned by direct actions are distinct from transaction IDs. Wait for updated query results before navigating.

- Create and manage communities with `create_community`, `set_meta`, `set_policy`, `set_category`, `remove_category` and `transfer_ownership`.
- Use `join`, `leave`, `invite`, `accept_invite`, `decline_invite`, `create_invite_link` and `join_with_link`. Creating a link returns the secret for the URL fragment. The plugin takes duration in days and prepares the commitment. Redemption reveals the secret in the transaction. Use a single redemption when forwarding is undesirable. Direct `revokeInviteLink` takes the hash.
- Edit content with `edit_post`, `edit_topic` and `delete_post`. Call `like` with the desired state. Report a post via `flag`.
- Moderate via `set_role`, `silence`, `ban`, `unban`, `set_topic_flags`, `hide_post` and `resolve_flags`. A silence uses days in the plugin, Unix seconds on chain, and zero to clear it in either interface.

The `forum.events` callbacks are invalidations. On `changed` reload visible lists and the named topic when nonzero. On `noticed`, `membership_changed`, `settings_changed` or `local_changed`, refresh the relevant notifications, membership, settings or local state.
