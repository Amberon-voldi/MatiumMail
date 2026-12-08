import { getCurrentSessions, listMailboxesForUser } from "@/server/auth/dal";
import { apiError, errorResponse, json } from "@/server/api";

/**
 * Where the start page should go: the most recently signed-in account's own
 * mailbox (or the first one it can open), trying each signed-in account in
 * turn. `mailboxId: null` means no account here has a mailbox.
 */
export async function GET(): Promise<Response> {
  try {
    const sessions = await getCurrentSessions();
    if (sessions.length === 0) return apiError(401, "Your session has ended. Please sign in again.", "unauthenticated");
    for (const { user } of sessions) {
      const mailboxes = await listMailboxesForUser(user.id);
      const target = mailboxes.find((m) => m.address === user.email) ?? mailboxes[0];
      if (target) return json({ mailboxId: target.id });
    }
    return json({ mailboxId: null });
  } catch (err) {
    return errorResponse(err);
  }
}
