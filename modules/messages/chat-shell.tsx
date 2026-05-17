"use client";

import { useQuery } from "@tanstack/react-query";
import { io, type Socket } from "socket.io-client";
import { useCallback, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  getSocketNamespace,
  getSocketOrigin,
  getSocketPath,
} from "@/lib/env";
import { fetchMessages, messageToChat } from "@/lib/api/messaging";
import { cn } from "@/lib/utils";

export type ChatMessage = {
  id: string;
  text: string;
  at: number;
  from?: string;
};

type ChatShellProps = {
  className?: string;
  showSetupHint?: boolean;
  conversationId?: string;
  demoMode?: boolean;
};

export function ChatShell({
  className,
  showSetupHint = true,
  conversationId,
  demoMode = false,
}: ChatShellProps) {
  const [status, setStatus] = useState<
    "idle" | "connecting" | "open" | "error"
  >("idle");
  const [liveMessages, setLiveMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const socketRef = useRef<Socket | null>(null);

  const historyQuery = useQuery({
    queryKey: ["messaging", "messages", conversationId],
    queryFn: () => fetchMessages(conversationId!),
    enabled: Boolean(conversationId && !demoMode),
  });

  const historyMessages = useMemo(() => {
    if (demoMode || !historyQuery.data) return [];
    return [...historyQuery.data]
      .map(messageToChat)
      .sort((a, b) => a.at - b.at);
  }, [demoMode, historyQuery.data]);

  const messages = useMemo(() => {
    const byId = new Map<string, ChatMessage>();
    for (const m of historyMessages) byId.set(m.id, m);
    for (const m of liveMessages) byId.set(m.id, m);
    return [...byId.values()].sort((a, b) => a.at - b.at);
  }, [historyMessages, liveMessages]);

  const appendMessage = useCallback((msg: ChatMessage) => {
    setLiveMessages((prev) => {
      if (prev.some((m) => m.id === msg.id)) return prev;
      return [...prev, msg];
    });
  }, []);

  const disconnect = useCallback(() => {
    socketRef.current?.removeAllListeners();
    socketRef.current?.disconnect();
    socketRef.current = null;
    setStatus("idle");
  }, []);

  const connect = useCallback(async () => {
    if (demoMode || !conversationId) return;
    disconnect();
    setLiveMessages([]);
    setStatus("connecting");

    const tokRes = await fetch("/api/auth/socket-token", { cache: "no-store" });
    if (!tokRes.ok) {
      setStatus("error");
      return;
    }
    const body = (await tokRes.json().catch(() => null)) as {
      token?: string;
    } | null;
    if (!body?.token) {
      setStatus("error");
      return;
    }

    const socket = io(`${getSocketOrigin()}${getSocketNamespace()}`, {
      path: getSocketPath(),
      transports: ["websocket", "polling"],
      auth: { token: body.token },
      withCredentials: true,
    });
    socketRef.current = socket;

    socket.on("connect", () => {
      setStatus("open");
      socket.emit("joinConversation", { conversationId });
    });
    socket.on("connect_error", () => setStatus("error"));
    socket.on("disconnect", () => setStatus("idle"));
    socket.on(
      "message",
      (payload: {
        id?: unknown;
        body?: unknown;
        text?: unknown;
        createdAt?: unknown;
        senderId?: unknown;
      }) => {
        if (!payload || typeof payload !== "object") return;
        appendMessage(
          messageToChat({
            _id:
              typeof payload.id === "string"
                ? payload.id
                : globalThis.crypto.randomUUID(),
            conversationId,
            senderId:
              typeof payload.senderId === "string" ? payload.senderId : "",
            body:
              typeof payload.body === "string"
                ? payload.body
                : typeof payload.text === "string"
                  ? payload.text
                  : "",
            createdAt:
              typeof payload.createdAt === "string"
                ? payload.createdAt
                : undefined,
          }),
        );
      },
    );
  }, [appendMessage, conversationId, demoMode, disconnect]);

  function send() {
    const socket = socketRef.current;
    const text = input.trim();
    if (!socket?.connected || !text || !conversationId) return;
    socket.emit("sendMessage", { conversationId, body: text });
    setInput("");
  }

  return (
    <div
      className={cn(
        "flex min-h-[420px] flex-col gap-4 rounded-xl border bg-card p-4 ring-1 ring-foreground/10",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm">
          <span
            className={cn(
              "inline-flex size-2 rounded-full",
              status === "open" && "bg-emerald-500",
              status === "connecting" && "animate-pulse bg-amber-500",
              status === "error" && "bg-destructive",
              status === "idle" && "bg-muted-foreground",
            )}
            aria-hidden
          />
          <span className="text-muted-foreground">
            {demoMode && "Demo thread"}
            {!demoMode && status === "idle" && "Disconnected"}
            {!demoMode && status === "connecting" && "Connecting…"}
            {!demoMode && status === "open" && "Connected"}
            {!demoMode &&
              status === "error" &&
              "Connection failed (check jobswipe-be /messaging gateway)"}
            {!demoMode &&
              historyQuery.isLoading &&
              status !== "open" &&
              " · Loading history…"}
          </span>
        </div>
        <div className="flex gap-2">
          {!demoMode && status === "open" ? (
            <Button type="button" size="sm" variant="outline" onClick={disconnect}>
              Disconnect
            </Button>
          ) : !demoMode ? (
            <Button type="button" size="sm" onClick={connect}>
              Connect
            </Button>
          ) : null}
        </div>
      </div>

      <div
        className="min-h-[200px] flex-1 space-y-2 overflow-y-auto rounded-lg border bg-muted/20 p-3 text-sm"
        role="log"
        aria-live="polite"
      >
        {messages.length === 0 ? (
          <p className="text-muted-foreground">
            {showSetupHint ? (
              <>
                {demoMode
                  ? "Demo thread — sign in and pick a live conversation for API history."
                  : "Connect for live messages. REST history loads automatically when available."}
              </>
            ) : (
              <>No messages yet.</>
            )}
          </p>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="rounded-md bg-background px-3 py-2 shadow-sm">
              <p className="whitespace-pre-wrap">{m.text}</p>
              <p className="mt-1 text-muted-foreground text-xs">
                {m.from ? `${m.from.slice(-6)} · ` : ""}
                {new Date(m.at).toLocaleTimeString()}
              </p>
            </div>
          ))
        )}
      </div>

      <div className="flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              send();
            }
          }}
          rows={2}
          placeholder="Type a message…"
          className="min-h-10 flex-1 resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          disabled={demoMode || status !== "open" || !conversationId}
        />
        <Button
          type="button"
          className="self-end"
          disabled={
            demoMode || status !== "open" || !input.trim() || !conversationId
          }
          onClick={send}
        >
          Send
        </Button>
      </div>
    </div>
  );
}