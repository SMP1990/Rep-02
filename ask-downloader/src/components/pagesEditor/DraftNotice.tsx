import React from 'react';
import { Send, Trash2 } from 'lucide-react';
import type { PageDraft } from './usePageDrafts';

interface Props {
  draft: PageDraft;
  pageName: string;
  /** The page also has typed changes that are not saved yet. */
  dirty: boolean;
  /** Left out when the account may not publish. */
  onPublish?: () => void;
  onDelete: () => void;
}

/** Shown above a page whose new text is saved but not live. */
export const DraftNotice: React.FC<Props> = ({ draft, pageName, dirty, onPublish, onDelete }) => (
  <div role="note" className="flex flex-wrap items-center justify-between gap-3 mx-5 mt-5 px-4 py-3 rounded-xl border border-amber-300 dark:border-amber-500/40 bg-amber-50 dark:bg-amber-500/10">
    <p className="text-xs text-[#2e2440] dark:text-white min-w-0">
      <b>Draft, not live yet.</b> Saved by {draft.by}, {new Date(draft.at).toLocaleString()}. Visitors still see the old text.
      {!onPublish && ' Someone with the publish permission puts it live.'}
      {onPublish && dirty && ' Save your changes first, then publish.'}
    </p>
    <div className="flex items-center gap-2">
      <button type="button" onClick={onDelete}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg border border-[#eae3ee] dark:border-[#2e1d4d] bg-white dark:bg-[#181224] text-[#726c85] dark:text-[#b5a9cd] hover:text-rose-600 cursor-pointer">
        <Trash2 className="w-3.5 h-3.5" /> Delete draft
      </button>
      {onPublish && (
        <button type="button" onClick={onPublish} disabled={dirty} title={`Put this text live on ${pageName}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-bold rounded-lg text-white bg-emerald-700 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed">
          <Send className="w-3.5 h-3.5" /> Publish
        </button>
      )}
    </div>
  </div>
);
