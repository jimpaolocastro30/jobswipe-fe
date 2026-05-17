"use client";

import { useMutation } from "@tanstack/react-query";
import { useState } from "react";

import { applyToJob } from "@/lib/api/applications";
import { Button } from "@/components/ui/button";
import { formatApiMessage } from "@/lib/api/format-message";
import { ApiError } from "@/services/api";

type ApplyJobButtonProps = {
  jobId: string;
  disabled?: boolean;
};

export function ApplyJobButton({ jobId, disabled }: ApplyJobButtonProps) {
  const [message, setMessage] = useState<string | null>(null);

  const mutation = useMutation({
    mutationFn: () => applyToJob(jobId),
    onSuccess: () => setMessage("Application submitted."),
    onError: (err) => {
      setMessage(
        err instanceof ApiError
          ? formatApiMessage(err.body, err.message)
          : "Apply failed — sign in as job_seeker or freelancer.",
      );
    },
  });

  return (
    <div className="flex flex-col items-center gap-1">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={disabled || mutation.isPending}
        onClick={() => mutation.mutate()}
      >
        {mutation.isPending ? "Applying…" : "Apply"}
      </Button>
      {message ? (
        <span className="max-w-[140px] text-center text-xs text-muted-foreground">
          {message}
        </span>
      ) : null}
    </div>
  );
}
