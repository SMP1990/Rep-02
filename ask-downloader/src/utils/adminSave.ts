/** Sends an admin change to the server and reports honestly whether it was saved. */
export type SaveResult = { ok: true } | { ok: false; message: string };

export async function adminSave(method: string, url: string, body?: unknown): Promise<SaveResult> {
  let res: Response;
  try {
    res = await fetch(url, {
      method,
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    return { ok: false, message: 'Not saved. Could not reach the server. Check your internet and try again.' };
  }
  const data = await res.json().catch(() => null);
  if (res.ok && data?.success !== false) return { ok: true };
  if (res.status === 401) {
    return { ok: false, message: 'Not saved. You are signed out. Copy your text, sign in again, then save.' };
  }
  if (res.status === 403) {
    const permission = /"([^"]+)" permission/.exec(String(data?.message || ''))?.[1];
    return {
      ok: false,
      message: `Not saved. Your account is not allowed to do this${permission ? ` (it needs "${permission}")` : ''}. Ask the Master Admin.`,
    };
  }
  return { ok: false, message: `Not saved. The server could not save this (error ${res.status}). Please try again.` };
}
