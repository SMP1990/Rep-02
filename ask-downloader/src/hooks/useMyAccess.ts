import { useEffect, useState } from 'react';

/**
 * What the signed-in admin may do, so screens can hide buttons that would be
 * refused. Only a convenience: the server checks every action itself, so until
 * the answer arrives (or if it fails) everything is shown.
 */
export function useMyAccess(): (permission: string) => boolean {
  const [permissions, setPermissions] = useState<string[] | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/me', { credentials: 'same-origin' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (active && Array.isArray(d?.user?.permissions)) setPermissions(d.user.permissions); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  return (permission) => permissions === null || permissions.includes(permission);
}
