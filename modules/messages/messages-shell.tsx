"use client";

import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  conversationId,
  conversationTitle,
  fetchConversations,
} from "@/lib/api/messaging";
import { demoThreads } from "@/lib/demo-threads";
import { ApiError } from "@/services/api";
import { cn } from "@/lib/utils";

import { ChatShell } from "./chat-shell";

export function MessagesShell() {
  const searchParams = useSearchParams();
  const conversationFromUrl = searchParams.get("conversation") ?? "";

  const conversationsQuery = useQuery({
    queryKey: ["messaging", "conversations"],
    queryFn: fetchConversations,
    retry: false,
  });

  const usingDemo =
    conversationsQuery.isError ||
    (conversationsQuery.isSuccess &&
      (conversationsQuery.data?.length ?? 0) === 0);

  const threads = useMemo(() => {
    if (!usingDemo && conversationsQuery.data?.length) {
      return conversationsQuery.data.map((c) => ({
        id: conversationId(c),
        title: conversationTitle(c),
        preview: c.lastMessagePreview ?? "No messages yet",
        unread: c.unreadCount ?? 0,
        updatedAt: c.updatedAt
          ? new Date(c.updatedAt).toLocaleString()
          : "",
      }));
    }
    return demoThreads;
  }, [usingDemo, conversationsQuery.data]);

  const [selectedId, setSelectedId] = useState(conversationFromUrl);
  const activeId =
    selectedId || conversationFromUrl || threads[0]?.id || "";
  const thread = threads.find((t) => t.id === activeId);

  const authRequired =
    conversationsQuery.error instanceof ApiError &&
    conversationsQuery.error.status === 401;

  return (
    <div className="grid min-h-[min(70vh,640px)] gap-0 overflow-hidden rounded-xl border bg-card ring-1 ring-foreground/10 md:grid-cols-[minmax(0,280px)_1fr]">
      <aside
        id="thread-list-top"
        className="flex max-h-[40vh] flex-col border-b md:max-h-none md:border-r md:border-b-0"
      >
        <div className="shrink-0 border-b px-4 py-3">
          <h2 className="font-heading font-semibold">Inbox</h2>
          <p className="text-muted-foreground text-xs">
            {authRequired
              ? "Sign in to load GET /messaging/conversations."
              : usingDemo
                ? "No API conversations — showing demo threads."
                : "Live from jobswipe-be."}
          </p>
        </div>
        <ul className="min-h-0 flex-1 overflow-y-auto">
          {conversationsQuery.isLoading ? (
            <li className="px-4 py-3 text-muted-foreground text-sm">
              Loading conversations…
            </li>
          ) : null}
          {threads.map((t) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => setSelectedId(t.id)}
                className={cn(
                  "flex w-full flex-col gap-1 border-b px-4 py-3 text-left text-sm transition-colors hover:bg-muted/60",
                  activeId === t.id && "bg-muted/40",
                )}
              >
                <span className="flex items-start justify-between gap-2">
                  <span className="font-medium">{t.title}</span>
                  {t.unread > 0 ? (
                    <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                      {t.unread}
                    </span>
                  ) : null}
                </span>
                <span className="line-clamp-1 text-muted-foreground text-xs">
                  {t.preview}
                </span>
                <span className="text-muted-foreground text-xs">{t.updatedAt}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <section className="flex min-h-0 min-w-0 flex-col">
        {thread ? (
          <>
            <div className="flex shrink-0 items-center gap-2 border-b px-3 py-2 md:px-4 md:py-3">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="md:hidden"
                onClick={() => {
                  const el = document.getElementById("thread-list-top");
                  el?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Threads
              </Button>
              <div className="min-w-0 flex-1">
                <h2 className="truncate font-heading font-semibold text-sm md:text-base">
                  {thread.title}
                </h2>
                <p className="truncate text-muted-foreground text-xs">
                  {thread.preview}
                </p>
              </div>
            </div>
            <div className="flex min-h-0 flex-1 flex-col p-3">
              <ChatShell
                key={usingDemo ? "demo" : activeId}
                className="min-h-[320px] flex-1 border-0 shadow-none ring-0 md:min-h-[380px]"
                showSetupHint={false}
                conversationId={usingDemo ? undefined : activeId}
                demoMode={usingDemo}
              />
            </div>
          </>
        ) : null}
      </section>
    </div>
  );
}
