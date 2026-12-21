/**
 * Who may do what with a blog post.
 *
 * Writing and publishing are separate: without `blog.publish` a person can
 * prepare drafts, but nothing they do may change what visitors see. That is why
 * a live post is closed to them too: editing it would go live at once.
 */
import type { Permission } from './adminUsers.ts';

type Can = (permission: Permission) => boolean;

const isLive = (post: any) => post?.status === 'published';

/** The permission missing for creating `post`, or null when it is allowed. */
export function missingForCreate(can: Can, post: any, existing: any): Permission | null {
  if (!can('blog.create')) return 'blog.create';
  // The same id again would replace that post, so it counts as an edit.
  if (existing && !can('blog.edit')) return 'blog.edit';
  if ((isLive(post) || isLive(existing)) && !can('blog.publish')) return 'blog.publish';
  return null;
}

/** The permission missing for changing `existing`, or null when it is allowed. */
export function missingForUpdate(can: Can, existing: any, updates: any): Permission | null {
  const keys = Object.keys(updates || {});
  const onlyStatus = keys.length === 1 && keys[0] === 'status';
  // An approver may publish or unpublish without being able to change the text.
  if (!onlyStatus && !can('blog.edit')) return 'blog.edit';
  if ((onlyStatus || isLive(existing) || isLive(updates)) && !can('blog.publish')) return 'blog.publish';
  return null;
}
