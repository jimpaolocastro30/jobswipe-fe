"use client";

import { SAMPLE_PASSWORD, SAMPLE_USERS } from "@/lib/api/sample-users";
import { cn } from "@/lib/utils";

type SampleUsersHintProps = {
  onPick: (email: string, password: string) => void;
  className?: string;
};

export function SampleUsersHint({ onPick, className }: SampleUsersHintProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-dashed bg-muted/30 px-3 py-2 text-xs",
        className,
      )}
    >
      <p className="font-medium text-foreground">Sample users (seed script)</p>
      <p className="mt-1 text-muted-foreground">
        Password for all: <code className="rounded bg-muted px-1">{SAMPLE_PASSWORD}</code>
      </p>
      <ul className="mt-2 space-y-1">
        {SAMPLE_USERS.map((u) => (
          <li key={u.email}>
            <button
              type="button"
              className="text-left text-primary underline-offset-4 hover:underline"
              onClick={() => onPick(u.email, SAMPLE_PASSWORD)}
            >
              {u.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
