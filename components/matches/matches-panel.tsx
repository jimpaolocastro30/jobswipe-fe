"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";

import { OpenConversationForm } from "@/components/messaging/open-conversation-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  fetchMatches,
  matchId,
  peerDisplayName,
  peerFromMatch,
} from "@/lib/api/matches";
import { ApiError } from "@/services/api";
import { useAuthStore } from "@/store/auth-store";

export function MatchesPanel() {
  const userId = useAuthStore((s) => s.user?.id);
  const query = useQuery({
    queryKey: ["matches"],
    queryFn: fetchMatches,
    enabled: Boolean(userId),
  });

  if (!userId) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Matches</CardTitle>
          <CardDescription>Sign in to see GET /matches.</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (query.isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Matches</CardTitle>
          <CardDescription>Loading…</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (query.isError) {
    const msg =
      query.error instanceof ApiError
        ? query.error.message
        : "Failed to load matches.";
    return (
      <Card>
        <CardHeader>
          <CardTitle>Matches</CardTitle>
          <CardDescription className="text-destructive">{msg}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const matches = query.data ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Matches</CardTitle>
        <CardDescription>
          From <code className="rounded bg-muted px-1 text-xs">GET /matches</code>.
          Open a conversation with a matched peer, then go to{" "}
          <Link href="/messages" className="underline-offset-4 hover:underline">
            Messages
          </Link>
          .
        </CardDescription>
      </CardHeader>
      <CardContent>
        {matches.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            No matches yet. Swipe right on users to create mutual matches.
          </p>
        ) : (
          <ul className="space-y-3">
            {matches.map((m) => {
              const peer = peerFromMatch(m, userId);
              const peerId = peer ? (peer.id ?? peer._id) : null;
              const label = peerDisplayName(peer);
              return (
                <li
                  key={matchId(m)}
                  className="flex flex-col gap-2 rounded-lg border px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-medium text-sm">{label}</p>
                    <p className="text-muted-foreground text-xs">
                      {m.createdAt
                        ? new Date(m.createdAt).toLocaleString()
                        : "Matched"}
                    </p>
                  </div>
                  {peerId ? (
                    <OpenConversationForm
                      peerUserId={peerId}
                      peerLabel={label}
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
