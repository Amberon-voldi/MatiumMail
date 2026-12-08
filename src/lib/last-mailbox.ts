/**
 * The mailbox this device last opened, so the start page can go straight to
 * it without asking the server first. Only an id (no mail, no address), and
 * best-effort: blocked storage just means the start page asks /api/start.
 */

const KEY = "mm:last-mailbox";

export function readLastMailbox(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

export function rememberLastMailbox(mailboxId: string): void {
  try {
    localStorage.setItem(KEY, mailboxId);
  } catch {
    // best effort
  }
}

export function forgetLastMailbox(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // best effort
  }
}
