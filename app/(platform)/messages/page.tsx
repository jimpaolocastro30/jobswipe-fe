import { Suspense } from "react";

import { MessagesShell } from "@/modules/messages/messages-shell";

export default function MessagesPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Messages
        </h1>
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          Thread list and conversation: side-by-side from the `md` breakpoint; on
          phones the list caps height so the composer stays reachable. Socket.IO
          connects once your Nest gateway accepts the handshake.
        </p>
      </div>
      <Suspense fallback={<p className="text-muted-foreground text-sm">Loading inbox…</p>}>
        <MessagesShell />
      </Suspense>
    </div>
  );
}
