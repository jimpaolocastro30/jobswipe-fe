"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { formatApiMessage } from "@/lib/api/format-message";
import {
  conversationId,
  openConversation,
} from "@/lib/api/messaging";
import { ApiError } from "@/services/api";

type OpenConversationFormProps = {
  peerUserId: string;
  peerLabel: string;
  onOpened?: (conversationId: string) => void;
};

export function OpenConversationForm({
  peerUserId,
  peerLabel,
  onOpened,
}: OpenConversationFormProps) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [error, setError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: () => openConversation(peerUserId),
    onSuccess: (conv) => {
      setError(null);
      void queryClient.invalidateQueries({ queryKey: ["messaging", "conversations"] });
      const id = conversationId(conv);
      onOpened?.(id);
      router.push(`/messages?conversation=${encodeURIComponent(id)}`);
    },
    onError: (err) => {
      setError(
        err instanceof ApiError
          ? formatApiMessage(err.body, err.message)
          : "Could not open conversation.",
      );
    },
  });

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        type="button"
        size="sm"
        variant="outline"
        disabled={mutation.isPending}
        onClick={() => mutation.mutate()}
      >
        {mutation.isPending ? "Opening…" : `Message ${peerLabel}`}
      </Button>
      {error ? (
        <span className="text-destructive text-xs" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}
