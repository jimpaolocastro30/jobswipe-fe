"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "@/lib/motion-client";
import { Sparkles } from "lucide-react";
import { useCallback, useMemo, useState } from "react";

import { ApplyJobButton } from "@/components/swipe/apply-job-button";
import { SwipeActionBar } from "@/components/swipe/swipe-action-bar";
import { Button } from "@/components/ui/button";
import { useJobsDeck } from "@/hooks/use-jobs-deck";
import { recordJobSwipe } from "@/lib/api/jobs";
import { cn } from "@/lib/utils";
import type { JobSwipeCard } from "@/types/models";

import { SwipeDeck } from "./swipe-deck";

const FILTERS = [
  { id: "remote", label: "Remote", test: (c: JobSwipeCard) => /remote/i.test(c.location) },
  {
    id: "design",
    label: "Design",
    test: (c: JobSwipeCard) => c.tags.some((t) => /design|figma|ux/i.test(t)),
  },
  {
    id: "eng",
    label: "Engineering",
    test: (c: JobSwipeCard) =>
      c.tags.some((t) =>
        /next|nest|react|engineer|stack|typescript/i.test(t),
      ),
  },
] as const;

type HistoryEntry = { direction: "left" | "right"; card: JobSwipeCard };

export function SwipeExperience() {
  const reduceMotion = useReducedMotion();
  const { cards: sourceCards, isLoading, usingDemoFallback } = useJobsDeck();
  const sourceKey = useMemo(
    () => sourceCards.map((c) => c.id).join("|"),
    [sourceCards],
  );
  const [activeFilters, setActiveFilters] = useState<Set<string>>(() => new Set());
  const [deckKey, setDeckKey] = useState(sourceKey);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(() => new Set());
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [matchCard, setMatchCard] = useState<JobSwipeCard | null>(null);

  if (sourceKey !== deckKey) {
    setDeckKey(sourceKey);
    setDismissedIds(new Set());
    setHistory([]);
    setMatchCard(null);
  }

  const filteredPool = useMemo(() => {
    if (activeFilters.size === 0) return [...sourceCards];
    const tests = FILTERS.filter((f) => activeFilters.has(f.id)).map((f) => f.test);
    return sourceCards.filter((c) => tests.every((t) => t(c)));
  }, [activeFilters, sourceCards]);

  const visible = useMemo(
    () => filteredPool.filter((c) => !dismissedIds.has(c.id)),
    [filteredPool, dismissedIds],
  );

  const reviewed = filteredPool.length - visible.length;

  const toggleFilter = (id: string) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const resetDeck = useCallback(() => {
    setDismissedIds(new Set());
    setHistory([]);
    setMatchCard(null);
  }, []);

  const onDismiss = useCallback(
    (direction: "left" | "right", card: JobSwipeCard) => {
      setHistory((h) => [...h, { direction, card }]);
      setDismissedIds((prev) => new Set(prev).add(card.id));

      if (!usingDemoFallback) {
        void recordJobSwipe(card.id, direction).catch(() => undefined);
      }

      if (direction === "right" && usingDemoFallback && Math.random() < 0.4) {
        setMatchCard(card);
        window.setTimeout(() => setMatchCard(null), 3200);
      }
    },
    [usingDemoFallback],
  );

  const undo = useCallback(() => {
    setHistory((h) => {
      if (h.length === 0) return h;
      const last = h[h.length - 1];
      setDismissedIds((prev) => {
        const next = new Set(prev);
        next.delete(last.card.id);
        return next;
      });
      return h.slice(0, -1);
    });
  }, []);

  const top = visible[0];
  const pass = () => top && onDismiss("left", top);
  const like = () => top && onDismiss("right", top);

  if (isLoading) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-3xl bg-card/60 p-8 text-center">
        <div className="size-10 animate-pulse rounded-full bg-brand-blue/20" />
        <p className="text-muted-foreground text-sm">Loading roles for you…</p>
      </div>
    );
  }

  if (filteredPool.length === 0) {
    return (
      <motion.div
        className="rounded-3xl border border-dashed border-brand-blue/30 bg-card/80 p-10 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p className="font-heading font-semibold text-lg">No roles match</p>
        <p className="mt-2 text-muted-foreground text-sm">
          Clear a filter or publish jobs on the backend to refill your deck.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="space-y-5"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      {usingDemoFallback ? (
        <p className="rounded-2xl border border-brand-coral/30 bg-brand-coral/10 px-4 py-2.5 text-amber-950 text-sm dark:text-amber-100">
          Demo deck — connect{" "}
          <code className="rounded bg-background/60 px-1 text-xs">jobswipe-be</code>{" "}
          to swipe live listings.
        </p>
      ) : null}

      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-brand-coral to-brand-magenta text-white shadow-sm">
              <Sparkles className="size-4" aria-hidden />
            </span>
            <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Discover
            </h1>
          </div>
          <p className="mt-1.5 max-w-md text-muted-foreground text-sm">
            Swipe right to shortlist · left to pass · arrows work on desktop
          </p>
        </div>
        <div className="flex items-center gap-2 self-start">
          <span className="rounded-full bg-brand-blue/10 px-3 py-1 font-medium text-brand-blue text-xs tabular-nums">
            {reviewed}/{filteredPool.length} reviewed
          </span>
          <Button type="button" variant="ghost" size="sm" onClick={resetDeck}>
            Reset
          </Button>
        </div>
      </header>

      <motion.div
        className="flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.08 }}
      >
        {FILTERS.map((f) => {
          const active = activeFilters.has(f.id);
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => toggleFilter(f.id)}
              className={cn(
                "shrink-0 rounded-full border px-4 py-2 font-medium text-sm transition-all",
                active
                  ? "border-brand-blue bg-brand-blue text-primary-foreground shadow-md"
                  : "border-border bg-card text-foreground/80 hover:border-brand-blue/40",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </motion.div>

      <SwipeDeck cards={visible} onDismiss={onDismiss} />

      <SwipeActionBar
        onPass={pass}
        onLike={like}
        onUndo={undo}
        canPass={Boolean(top)}
        canLike={Boolean(top)}
        canUndo={history.length > 0}
      >
        {top && !usingDemoFallback ? (
          <ApplyJobButton jobId={top.id} />
        ) : null}
      </SwipeActionBar>

      <AnimatePresence>
        {matchCard ? (
          <motion.div
            key={matchCard.id}
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 32, scale: 0.9 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
            className="pointer-events-none fixed inset-x-4 bottom-28 z-50 mx-auto max-w-sm overflow-hidden rounded-2xl border-2 border-swipe-like bg-card p-5 text-center shadow-2xl sm:bottom-10"
            role="status"
            aria-live="polite"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.2 155 / 0.4), oklch(0.68 0.19 25 / 0.25))",
              }}
              aria-hidden
            />
            <p className="relative font-heading text-2xl font-bold text-swipe-like">
              It&apos;s a match!
            </p>
            <p className="relative mt-1 text-muted-foreground text-sm">
              {matchCard.title} · {matchCard.company}
            </p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
