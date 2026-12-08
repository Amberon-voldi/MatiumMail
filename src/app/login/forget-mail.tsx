"use client";

import { useEffect } from "react";
import { forgetLastMailbox } from "@/lib/last-mailbox";
import { forgetAllMail } from "@/lib/mail-cache";

/** Signed out: nothing of anyone's mail stays on this device. */
export function ForgetMail() {
  useEffect(() => {
    forgetLastMailbox();
    void forgetAllMail();
  }, []);
  return null;
}
