"use client";

import { Heart, RotateCcw, X } from "lucide-react";

import { cn } from "@/lib/utils";

type SwipeActionBarProps = {
  onPass: () => void;
  onLike: () => void;
  onUndo?: () => void;
  canPass: boolean;
  canLike: boolean;
  canUndo?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export function SwipeActionBar({
  onPass,
  onLike,
  onUndo,
  canPass,
  canLike,
  canUndo = false,
  className,
  children,
}: SwipeActionBarProps) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-md items-center justify-center gap-5 pb-2",
        className,
      )}
    >
      {onUndo ? (
        <button
          type="button"
          onClick={onUndo}
          disabled={!canUndo}
          aria-label="Undo last swipe"
          className={cn(
            "flex size-11 items-center justify-center rounded-full border-2 border-border bg-card text-muted-foreground shadow-md transition-all",
            "hover:border-brand-blue/40 hover:text-brand-blue disabled:opacity-35",
          )}
        >
          <RotateCcw className="size-5" aria-hidden />
        </button>
      ) : null}

      <button
        type="button"
        onClick={onPass}
        disabled={!canPass}
        aria-label="Pass on this job"
        className={cn(
          "flex size-[4.25rem] items-center justify-center rounded-full border-[3px] border-swipe-pass/70 bg-card text-swipe-pass shadow-lg shadow-swipe-pass/15 transition-transform",
          "hover:scale-105 hover:bg-swipe-pass/5 active:scale-95 disabled:opacity-35",
        )}
      >
        <X className="size-8 stroke-[2.5]" aria-hidden />
      </button>

      <button
        type="button"
        onClick={onLike}
        disabled={!canLike}
        aria-label="Like this job"
        className={cn(
          "flex size-[4.25rem] items-center justify-center rounded-full border-[3px] border-swipe-like/70 bg-card text-swipe-like shadow-lg shadow-swipe-like/20 transition-transform",
          "hover:scale-105 hover:bg-swipe-like/5 active:scale-95 disabled:opacity-35",
        )}
      >
        <Heart className="size-8 fill-current stroke-[2.5]" aria-hidden />
      </button>

      {children}
    </div>
  );
}