import type { RouteType } from '../types/admin';

/** The signed-in account, as `/api/admin/me` describes it. */
export type MyAccount = { id: string; name: string; email: string; role: string; permissions: string[] };

/** Rights that open each admin screen: one of them is enough. The Overview is
 * open to everyone. This only tidies the dashboard; the server checks again. */
const SCREEN_NEEDS: Partial<Record<RouteType, string[]>> = {
  messages: ['messages.view'],
  subscribers: ['subscribers.view'],
  downloads: ['analytics.view'],
  visitors: ['analytics.view'],
  'admin-users': ['master'],
  'content-editor': ['settings.edit', 'pages.edit', 'pages.publish'],
  'blog-manager': ['blog.view', 'comments.view'],
  media: ['media.manage'],
  redirects: ['settings.edit'],
  'tools-seo': ['settings.view'],
  sounds: ['settings.view'],
  settings: ['settings.view'],
};

/** `me`: undefined = still loading, null = the server gave no answer (show all). */
export const canOpenScreen = (route: RouteType, me: MyAccount | null | undefined): boolean => {
  const needs = SCREEN_NEEDS[route];
  if (!needs || me === null) return true;
  if (!me) return false;
  return me.role === 'master' || needs.some((p) => me.permissions.includes(p));
};

export const roleLabel = (role: string) =>
  role === 'master' ? 'Master Admin' : role.charAt(0).toUpperCase() + role.slice(1);

/** Names that came with the site, not chosen by anyone. */
export const isDefaultName = (name?: string) => !name || ['admin', 'super admin'].includes(name.trim().toLowerCase());
