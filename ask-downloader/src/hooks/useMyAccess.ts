import { useAdmin } from '../context/AdminContext';

/**
 * What the signed-in admin may do, so screens can hide buttons that would be
 * refused. Only a convenience: the server checks every action itself, so if
 * its answer never came everything is shown.
 */
export function useMyAccess(): (permission: string) => boolean {
  return useAdmin().can;
}
