/**
 * Drafts of the website pages (About, Contact, Privacy, Terms, Legal).
 *
 * The live text stays in `sitePages`; a draft waits here, one per page, until
 * someone with `pages.publish` puts it live. Drafts are never sent to visitors.
 */
import type { Express, Request, Response } from 'express';
import * as store from './store.ts';
import type { AdminUser, Permission } from './adminUsers.ts';

const DRAFTS = 'sitePagesDraft';
const PAGE_KEYS = ['about', 'contact', 'privacy', 'terms', 'legal'];

type Draft = { content: any; by: string; at: string };
type Drafts = Record<string, Draft>;

interface Deps {
  currentUser: (req: Request) => AdminUser | null;
  can: (user: AdminUser, permission: Permission) => boolean;
  forbidden: (res: Response, permission: Permission) => any;
  livePages: () => any;
  /** Saves the live pages and translates new text. */
  saveLive: (pages: any) => void;
}

const readDrafts = () => store.read<Drafts>(DRAFTS, {});

const validContent = (key: string, content: any) =>
  !!content && typeof content === 'object' && !Array.isArray(content) &&
  (key === 'about' || key === 'contact' || Array.isArray(content.sections));

/** After a direct save, the drafts of the pages it saved (`keys`) or changed are out of date. */
export function dropReplacedDrafts(before: any, after: any, keys: string[]): void {
  const drafts = { ...readDrafts() };
  const same = (a: any, b: any) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
  const old = Object.keys(drafts).filter((k) => keys.includes(k) || !same(before?.[k], after?.[k]));
  if (!old.length) return;
  for (const k of old) delete drafts[k];
  store.write(DRAFTS, drafts);
}

export function registerPageDraftRoutes(app: Express, deps: Deps): void {
  /** Runs the handler when the visitor is signed in and has one of the permissions. */
  const guard = (needed: Permission[], run: (req: Request, res: Response, user: AdminUser) => any) =>
    (req: Request, res: Response): any => {
      const user = deps.currentUser(req);
      if (!user) return res.status(401).json({ error: 'UNAUTHORIZED' });
      if (!needed.some((p) => deps.can(user, p))) return deps.forbidden(res, needed[0]);
      return run(req, res, user);
    };

  app.get('/api/admin/page-drafts', guard(['pages.edit', 'pages.publish'], (_req, res) => res.json({ drafts: readDrafts() })));

  /** { pages: { about: {...}, ... } }: saves a draft of each page sent. */
  app.put('/api/admin/page-drafts', guard(['pages.edit'], (req, res, user) => {
    const pages = req.body?.pages || {};
    const keys = Object.keys(pages);
    if (!keys.length || keys.some((k) => !PAGE_KEYS.includes(k) || !validContent(k, pages[k]))) {
      return res.status(400).json({ success: false });
    }
    const drafts = { ...readDrafts() };
    const at = new Date().toISOString();
    for (const k of keys) drafts[k] = { content: pages[k], by: user.name, at };
    store.write(DRAFTS, drafts);
    return res.json({ success: true });
  }));

  app.delete('/api/admin/page-drafts/:key', guard(['pages.edit', 'pages.publish'], (req, res) => {
    const drafts = { ...readDrafts() };
    delete drafts[req.params.key];
    store.write(DRAFTS, drafts);
    return res.json({ success: true });
  }));

  /** { at }: the draft the approver read. A newer one is not published unseen. */
  app.post('/api/admin/page-drafts/:key/publish', guard(['pages.publish'], (req, res) => {
    const { [req.params.key]: draft, ...rest } = readDrafts();
    if (!draft) return res.status(404).json({ success: false });
    if (draft.at !== req.body?.at) return res.status(409).json({ success: false });
    deps.saveLive({ ...deps.livePages(), [req.params.key]: draft.content });
    store.write(DRAFTS, rest);
    return res.json({ success: true });
  }));
}
