"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Inbox } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { forgetLastMailbox, readLastMailbox } from "@/lib/last-mailbox";

type State = "opening" | "no-mailbox" | "failed";

/**
 * Shown the moment the app opens, then replaced by the inbox.
 *
 * With a mailbox remembered on this device it goes straight there (the mail
 * page re-checks the session and access itself). The id is forgotten before
 * leaving and saved again once that mailbox opens, so a stale id that bounces
 * back here can't loop: the second time round, /api/start decides.
 */
export function StartSplash() {
  const router = useRouter();
  const [state, setState] = useState<State>("opening");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const last = readLastMailbox();
    if (last) {
      forgetLastMailbox();
      router.replace(`/mail/${last}`);
      return;
    }
    let cancelled = false;
    fetch("/api/start", { cache: "no-store" })
      .then(async (res) => {
        if (cancelled) return;
        if (res.status === 401) return router.replace("/login");
        if (!res.ok) return setState("failed");
        const { mailboxId } = (await res.json()) as { mailboxId: string | null };
        if (cancelled) return;
        if (mailboxId) router.replace(`/mail/${mailboxId}`);
        else setState("no-mailbox");
      })
      .catch(() => !cancelled && setState("failed"));
    return () => {
      cancelled = true;
    };
  }, [router, attempt]);

  if (state === "no-mailbox") {
    return (
      <div className="max-w-sm text-center">
        <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border bg-muted/40">
          <Inbox className="size-5 text-muted-foreground" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-lg font-semibold tracking-tight">No mailbox yet</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This account doesn&apos;t have a mailbox it can open. Ask your administrator to grant one, or sign in with
          another address.
        </p>
        <Button asChild variant="outline" className="mt-6">
          <Link href="/accounts">Manage accounts</Link>
        </Button>
      </div>
    );
  }

  if (state === "failed") {
    return (
      <div className="flex max-w-sm flex-col items-center gap-4 text-center text-sm text-muted-foreground" role="alert">
        <Logo className="size-12" />
        Couldn&apos;t reach the mail server. Check your connection and try again.
        <Button
          variant="outline"
          onClick={() => {
            setState("opening");
            setAttempt((n) => n + 1);
          }}
        >
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 text-sm text-muted-foreground" role="status">
      <Logo className="size-12 animate-pulse" />
      Opening your inbox…
    </div>
  );
}
