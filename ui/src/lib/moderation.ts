// A reporter can attach a public route only if Forum has confirmed public readership.
// Missing category metadata must never make a private topic look public.
import type { Community, Category, Topic, Post } from "../plugin";
import { postPath } from "./handed-link";

type CommunityAccess = {
    base: string;
    community: Pick<Community, "members_only">;
    category(id: number): Pick<Category, "staff_only"> | undefined;
};

export function reportPath(
    here: CommunityAccess,
    topic: Pick<Topic, "id" | "unlisted" | "category">,
    post?: Pick<Post, "number" | "hidden" | "deleted" | "unreadable">,
): string | undefined {
    if (here.community.members_only !== false || topic.unlisted !== false) return;
    if (topic.category !== 0 && here.category(topic.category)?.staff_only !== false) return;
    if (!post) return `${here.base}/t/${topic.id}`;
    if (!post.hidden && !post.deleted && !post.unreadable) return postPath(here.base, topic.id, post.number);
}
