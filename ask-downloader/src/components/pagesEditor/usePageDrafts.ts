import { useCallback, useEffect, useState } from 'react';
import { adminSave } from '../../utils/adminSave';
import type { PageKey } from './pageList';

export type PageDraft = { content: any; by: string; at: string };
export type PageDrafts = Partial<Record<PageKey, PageDraft>>;

/** Page drafts waiting on the server (empty when the account may not see them). */
export function usePageDrafts() {
  const [drafts, setDrafts] = useState<PageDrafts>({});

  const reload = useCallback(async () => {
    try {
      const r = await fetch('/api/admin/page-drafts', { credentials: 'same-origin' });
      if (r.ok) setDrafts((await r.json()).drafts || {});
    } catch { /* keep what is on screen */ }
  }, []);
  useEffect(() => { void reload(); }, [reload]);

  return {
    drafts,
    reload,
    save: (pages: Partial<Record<PageKey, any>>) => adminSave('PUT', '/api/admin/page-drafts', { pages }),
    publish: (key: PageKey) => adminSave('POST', `/api/admin/page-drafts/${key}/publish`, { at: drafts[key]?.at }),
    remove: (key: PageKey) => adminSave('DELETE', `/api/admin/page-drafts/${key}`),
  };
}
