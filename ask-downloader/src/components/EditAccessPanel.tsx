import React, { useEffect, useRef, useState } from 'react';
import { PermissionPicker } from './PermissionPicker';

interface EditAccessPanelProps {
  account: { id: string; name: string; email: string; role: string; permissions: string[] };
  presets: Record<string, string[]>;
  /** Resolves to true when the server saved the change. */
  onSave: (role: string, permissions: string[]) => Promise<boolean>;
  onClose: () => void;
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x));

/** Changes what an existing admin may do; their password stays the same. */
export const EditAccessPanel: React.FC<EditAccessPanelProps> = ({ account, presets, onSave, onClose }) => {
  const [role, setRole] = useState(account.role);
  const [perms, setPerms] = useState(account.permissions);
  const [saving, setSaving] = useState(false);
  const boxRef = useRef<HTMLElement>(null);

  useEffect(() => { boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, []);

  const save = async () => {
    setSaving(true);
    // A set that no longer matches its role is shown as "custom" in the list.
    const finalRole = presets[role] && !sameSet(presets[role], perms) ? 'custom' : role;
    const ok = await onSave(finalRole, perms);
    setSaving(false);
    if (ok) onClose();
  };

  return (
    <section ref={boxRef} aria-label={`Access of ${account.name}`}
      className="mb-5 bg-white dark:bg-[#181224] rounded-2xl border-2 border-[#6d46b8] p-5 shadow-xs">
      <h2 className="text-sm font-extrabold text-[#2e2440] dark:text-white">Change access: {account.name}</h2>
      <p className="text-[11px] text-[#726c85] dark:text-[#b5a9cd] mb-3 break-all">{account.email} · the password stays the same</p>
      <PermissionPicker role={role} presets={presets} value={perms} onChange={(r, p) => { setRole(r); setPerms(p); }} />
      <div className="flex gap-2 mt-4">
        <button type="button" onClick={save} disabled={saving || (sameSet(perms, account.permissions) && role === account.role)}
          className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-[#4b2e83] to-[#6d46b8] rounded-xl cursor-pointer disabled:opacity-60 disabled:cursor-default">
          {saving ? 'Saving…' : 'Save access'}
        </button>
        <button type="button" onClick={onClose}
          className="px-4 py-2 text-xs font-bold rounded-xl border border-[#eae3ee] dark:border-[#2e1d4d] text-[#2e2440] dark:text-white cursor-pointer">
          Cancel
        </button>
      </div>
    </section>
  );
};
