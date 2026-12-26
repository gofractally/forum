// PsiDE API annotations. Names and fields are checked against the compiled ABI.

/// Register a new community. The creator becomes its owner and first administrator. Category 1 is created automatically.
/// @action createCommunity
/// @param slug Unique address of 3 to 24 lowercase ASCII letters, digits or hyphens, without an initial or trailing hyphen.
/// @param flags Policy bitmask. Add 1 for members-only content, 2 for invitation-only entry and 4 to let members invite others.
/// @param hue Display hue in degrees.
/// @param glyph Community icon, up to 16 UTF-8 bytes.
/// @param name Display name, 1 to 48 UTF-8 bytes.
/// @param description Community summary, up to 500 UTF-8 bytes.
/// @auth Any signed-in account.
/// @return New numeric community ID.
fn createCommunity() {}

/// Replace the community access and invitation policy.
/// @action setPolicy
/// @param community Numeric community ID returned by createCommunity.
/// @param flags Policy bitmask. Add 1 for members-only content, 2 for invitation-only entry and 4 to let members invite others.
/// @auth An active administrator.
/// @return No return value.
fn setPolicy() {}

/// Change the public profile. The slug stays the same.
/// @action setMeta
/// @param community Numeric community ID returned by createCommunity.
/// @param hue Display hue in degrees.
/// @param glyph Community icon, up to 16 UTF-8 bytes.
/// @param name Display name, 1 to 48 UTF-8 bytes.
/// @param description Community summary, up to 500 UTF-8 bytes.
/// @auth An active administrator.
/// @return No return value.
fn setMeta() {}

/// Create or update one category.
/// @action setCategory
/// @param community Numeric community ID returned by createCommunity.
/// @param category Category ID in the range 1 to 32.
/// @param hue Display hue in degrees.
/// @param flags Set bit 1 to restrict new topics to staff.
/// @param name Category name, 1 to 32 UTF-8 bytes.
/// @param description Summary, up to 160 UTF-8 bytes.
/// @auth An active administrator.
/// @return No return value.
fn setCategory() {}

/// Delete an empty category. Move its topics before removing it.
/// @action removeCategory
/// @param community Numeric community ID returned by createCommunity.
/// @param category Category ID in the range 1 to 32.
/// @auth An active administrator.
/// @return No return value.
fn removeCategory() {}

/// Promote an existing member to owner.
/// @action transferOwnership
/// @param community Numeric community ID returned by createCommunity.
/// @param to Account taking ownership.
/// @auth The current owner.
/// @return No return value.
fn transferOwnership() {}

/// Enter the community. An invitation-only community requires a pending unexpired invitation.
/// @action join
/// @param community Numeric community ID returned by createCommunity.
/// @auth An account that is neither banned nor already a member.
/// @return No return value.
fn join() {}

/// End your membership. Owners must transfer ownership before leaving.
/// @action leave
/// @param community Numeric community ID returned by createCommunity.
/// @auth A member other than the current owner.
/// @return No return value.
fn leave() {}

/// Invite a nonmember for seven days. An expired invitation may be replaced.
/// @action invite
/// @param community Numeric community ID returned by createCommunity.
/// @param account Recipient account. Banned accounts and recipients with live invitations cannot be invited.
/// @auth Staff, or an active member when policy bit 4 is set.
/// @return No return value.
fn invite() {}

/// Join by accepting a pending invitation before it expires.
/// @action acceptInvite
/// @param community Numeric community ID returned by createCommunity.
/// @auth The invited account.
/// @return No return value.
fn acceptInvite() {}

/// Remove your pending invitation without becoming a member.
/// @action declineInvite
/// @param community Numeric community ID returned by createCommunity.
/// @auth The invited account.
/// @return No return value.
fn declineInvite() {}

/// Register a time-limited invitation. Reusing the hash replaces the previous link record.
/// @action createInviteLink
/// @param community Numeric community ID returned by createCommunity.
/// @param secretHash First 16 bytes of SHA-256 of the invite secret.
/// @param uses Number of permitted redemptions, 1 to 65535.
/// @param expires Future expiration time in Unix seconds.
/// @auth Staff, or an active member when policy bit 4 is set.
/// @return No return value.
fn createInviteLink() {}

/// Redeem one use of an unexpired link. The final use removes the link.
/// @action joinWithLink
/// @param community Numeric community ID returned by createCommunity.
/// @param secret Original invite secret of at most 64 bytes. Redemption exposes it in the transaction.
/// @auth An account that is neither banned nor already a member.
/// @return No return value.
fn joinWithLink() {}

/// Invalidate a link immediately, including any remaining uses.
/// @action revokeInviteLink
/// @param community Numeric community ID returned by createCommunity.
/// @param secretHash First 16 bytes of SHA-256 of the invite secret.
/// @auth The active member who created the link, or staff.
/// @return No return value.
fn revokeInviteLink() {}

/// Assign a role to a member other than the owner.
/// @action setRole
/// @param community Numeric community ID returned by createCommunity.
/// @param account Member account.
/// @param role 0 for member, 1 for moderator or 2 for administrator.
/// @auth An active administrator.
/// @return No return value.
fn setRole() {}

/// Restrict participation without revoking membership or read access.
/// @action silence
/// @param community Numeric community ID returned by createCommunity.
/// @param account Member below your role.
/// @param until End time in Unix seconds. Use 0 to end the restriction now.
/// @auth An active moderator or administrator.
/// @return No return value.
fn silence() {}

/// Exclude an account and prevent it from joining.
/// @action ban
/// @param community Numeric community ID returned by createCommunity.
/// @param account Account to ban. You cannot target yourself, the owner or staff of equal or higher rank.
/// @auth An active moderator or administrator.
/// @return No return value.
fn ban() {}

/// Remove a ban. The account must rejoin separately.
/// @action unban
/// @param community Numeric community ID returned by createCommunity.
/// @param account Currently banned account.
/// @auth An active moderator or administrator.
/// @return No return value.
fn unban() {}

/// Publish a new topic and opening post.
/// @action newTopic
/// @param community Numeric community ID returned by createCommunity.
/// @param category Category ID in the range 1 to 32.
/// @param title Topic title, 1 to 200 UTF-8 bytes.
/// @param brotli True when body is Brotli-compressed.
/// @param textLen Uncompressed text length in bytes, up to 16384. Must equal the byte count for plain text.
/// @param body Post text encoded as UTF-8 or compressed bytes, 1 to 8192 stored bytes.
/// @auth A member who is not currently silenced. Staff status is required for a staff-only category.
/// @return Topic ID within the community.
fn newTopic() {}

/// Append a post to an open topic.
/// @action reply
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param replyTo Use 0 for the topic or an earlier post number for a direct reply.
/// @param mentions Up to eight account names. Nonmembers are ignored.
/// @param brotli True when body is Brotli-compressed.
/// @param textLen Uncompressed text length in bytes, up to 16384. Must equal the byte count for plain text.
/// @param body Post text encoded as UTF-8 or compressed bytes, 1 to 8192 stored bytes.
/// @auth A member who is not currently silenced.
/// @return Post number within the topic.
fn reply() {}

/// Replace the text of a post that has not been deleted.
/// @action editPost
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param post Post number within this topic. The opening post is 1.
/// @param brotli True when body is Brotli-compressed.
/// @param textLen Uncompressed text length in bytes, up to 16384. Must equal the byte count for plain text.
/// @param body Post text encoded as UTF-8 or compressed bytes, 1 to 8192 stored bytes.
/// @auth The author or a staff member, subject to membership and silence checks.
/// @return No return value.
fn editPost() {}

/// Rename or move an existing topic. Only staff can move it into a staff-only category.
/// @action editTopic
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param title Topic title, 1 to 200 UTF-8 bytes.
/// @param category Category ID in the range 1 to 32.
/// @auth The author or a staff member, subject to membership and silence checks.
/// @return No return value.
fn editTopic() {}

/// Mark a reply deleted. The opening post cannot be deleted. Staff can unlist its topic.
/// @action deletePost
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param post Post number within this topic. The opening post is 1.
/// @auth The author or a staff member, subject to membership and silence checks.
/// @return No return value.
fn deletePost() {}

/// Set your reaction to another member’s post.
/// @action like
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param post Post number within this topic. The opening post is 1.
/// @param on True to add your like, false to remove it.
/// @auth A member who is not currently silenced.
/// @return No return value.
fn like() {}

/// Report a post to staff for review.
/// @action flag
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param post Post number within this topic. The opening post is 1.
/// @param reason Client reason code. Use 1 for spam, 2 for off topic, 3 for inappropriate or 4 for other.
/// @auth A member who is not currently silenced.
/// @return No return value.
fn flag() {}

/// Replace topic moderation flags. At most eight topics can be pinned per community.
/// @action setTopicFlags
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param flags Bitmask with 1 for pinned, 2 for closed to replies and 8 for unlisted. Use 0 to clear all.
/// @auth An active moderator or administrator.
/// @return No return value.
fn setTopicFlags() {}

/// Change post visibility without deleting the post.
/// @action hidePost
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param post Post number within this topic. The opening post is 1.
/// @param hidden True to hide the post, false to restore visibility.
/// @auth An active moderator or administrator.
/// @return No return value.
fn hidePost() {}

/// Clear reports against this post in batches of up to 64. Check the review queue for remaining flags.
/// @action resolveFlags
/// @param community Numeric community ID returned by createCommunity.
/// @param topic Numeric topic ID within this community.
/// @param post Post number within this topic. The opening post is 1.
/// @auth An active moderator or administrator.
/// @return No return value.
fn resolveFlags() {}

/// Psibase account identifier. Use the account name in action JSON. PQL clients need the AccountNumber scalar handler for names.
/// @type AccountNumber
struct AccountNumber;
