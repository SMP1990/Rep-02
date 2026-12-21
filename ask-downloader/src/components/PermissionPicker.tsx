import React from 'react';

/** Grouped only for readability — the server decides what each one allows. */
const GROUPS: Record<string, [permission: string, meaning: string][]> = {
  Blog: [['blog.view', 'See drafts'], ['blog.create', 'Write new drafts'], ['blog.edit', 'Change drafts'], ['blog.publish', 'Publish posts and change live ones'], ['blog.delete', 'Delete posts']],
  Comments: [['comments.view', 'See comments'], ['comments.approve', 'Approve or reject'], ['comments.delete', 'Delete comments']],
  Messages: [['messages.view', 'Read messages'], ['messages.manage', 'Answer, archive, delete']],
  Subscribers: [['subscribers.view', 'See the list'], ['subscribers.manage', 'Remove people']],
  Media: [['media.manage', 'Upload and delete images']],
  Pages: [['pages.edit', 'Write drafts of About, Contact and legal pages'], ['pages.publish', 'Publish these pages']],
  Settings: [['settings.view', 'Look at settings, sounds and redirects (no changes)'], ['settings.edit', 'Change home page, tools and settings'], ['seo.edit', 'Not used at the moment']],
  Backups: [['backup.create', 'Make a backup'], ['backup.restore', 'Restore a backup']],
  Analytics: [['analytics.view', 'See statistics']],
};

interface PermissionPickerProps {
  role: string;
  presets: Record<string, string[]>;
  value: string[];
  onChange: (role: string, permissions: string[]) => void;
}

/** Role buttons that tick a ready-made set, plus one checkbox per permission. */
export const PermissionPicker: React.FC<PermissionPickerProps> = ({ role, presets, value, onChange }) => (
  <>
    <p className="text-xs font-bold text-[#2e2440] dark:text-white mb-1">Start from a role</p>
    <div className="flex flex-wrap gap-2 mb-3">
      {Object.keys(presets).filter((r) => r !== 'master').map((r) => (
        <button key={r} type="button" aria-pressed={role === r} onClick={() => onChange(r, [...presets[r]])}
          className={`px-3 py-1.5 text-[11px] font-bold rounded-lg cursor-pointer capitalize ${
            role === r ? 'bg-[#6d46b8] text-white' : 'bg-white dark:bg-[#241a38] text-[#726c85] dark:text-[#b5a9cd] border border-[#eae3ee] dark:border-[#2e1d4d]'
          }`}>{r}</button>
      ))}
    </div>

    <p className="text-xs font-bold text-[#2e2440] dark:text-white mb-1.5">Permissions ({value.length})</p>
    <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
      {Object.entries(GROUPS).map(([group, items]) => (
        <div key={group}>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#a29cb2]">{group}</p>
          {items.map(([p, meaning]) => (
            <label key={p} className="flex items-start gap-2 text-[11px] text-[#2e2440] dark:text-white cursor-pointer py-0.5">
              <input type="checkbox" checked={value.includes(p)} className="accent-[#6d46b8] mt-0.5"
                onChange={() => onChange(role, value.includes(p) ? value.filter((x) => x !== p) : [...value, p])} />
              <span>{meaning} <span className="font-mono text-[10px] text-[#726c85] dark:text-[#b5a9cd]">{p}</span></span>
            </label>
          ))}
        </div>
      ))}
    </div>
  </>
);
