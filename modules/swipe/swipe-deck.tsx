"use client";

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type PanInfo,
} from "@/lib/motion-client";
import { Briefcase, MapPin } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { companyAccent } from "@/lib/company-brand";
import type { JobSwipeCard } from "@/types/models";

const SWIPE_THRESHOLD = 90;

type DragVisual = {
  rotate: number;
  likeOpacity: number;
  passOpacity: number;
};

const IDLE_DRAG_VISUAL: DragVisual = {
  rotate: 0,
  likeOpacity: 0,
  passOpacity: 0,
};

function dragVisualFromX(v: number, reduceMotion: boolean | null): DragVisual {
  if (reduceMotion) return IDLE_DRAG_VISUAL;
  return {
    rotate: (v / 200) * 14,
    likeOpacity: v <= 40 ? 0 : v >= 120 ? 1 : (v - 40) / 80,
    passOpacity: v >= -40 ? 0 : v <= -120 ? 1 : (v + 40) / 80,
  };
}

export type SwipeDeckProps = {
  cards: JobSwipeCard[];
  onDismiss: (direction: "left" | "right", card: JobSwipeCard) => void;
};

export function SwipeDeck({ cards, onDismiss }: SwipeDeckProps) {
  const top = cards[0];

  const passTop = useCallback(() => {
    if (top) onDismiss("left", top);
  }, [onDismiss, top]);

  const likeTop = useCallback(() => {
    if (top) onDismiss("right", top);
  }, [onDismiss, top]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        passTop();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        likeTop();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [likeTop, passTop]);

  if (cards.length === 0) {
    return (
      <div className="flex min-h-[460px] flex-col items-center justify-center rounded-3xl border border-dashed border-brand-blue/25 bg-card/80 p-10 text-center swipe-card-shadow">
        <div className="mb-4 flex size-16 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
          <Briefcase className="size-8" aria-hidden />
        </div>
        <p className="font-heading text-xl font-semibold">You&apos;re all caught up</p>
        <p className="mt-2 max-w-xs text-muted-foreground text-sm leading-relaxed">
          Try different filters or check back when new roles land on your feed.
        </p>
      </div>
    );
  }

  return (
    <div
      className="relative mx-auto flex min-h-[520px] w-full max-w-[380px] touch-none items-center justify-center"
      aria-live="polite"
    >
      {cards.map((card, index) => (
        <SwipeCard
          key={card.id}
          card={card}
          stackIndex={index}
          stackSize={cards.length}
          onDismiss={onDismiss}
        />
      ))}
    </div>
  );
}

function SwipeCard({
  card,
  stackIndex,
  stackSize,
  onDismiss,
}: {
  card: JobSwipeCard;
  stackIndex: number;
  stackSize: number;
  onDismiss: (direction: "left" | "right", card: JobSwipeCard) => void;
}) {
  const x = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const brand = companyAccent(card.company);
  const [dragVisual, setDragVisual] = useState(IDLE_DRAG_VISUAL);

  useMotionValueEvent(x, "change", (v) => {
    setDragVisual(dragVisualFromX(v, reduceMotion));
  });

  useEffect(() => {
    setDragVisual(dragVisualFromX(x.get(), reduceMotion));
  }, [reduceMotion, x]);

  const isTop = stackIndex === 0;

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (!isTop) return;
    const offset = info.offset.x;
    const velocity = info.velocity.x;
    if (offset > SWIPE_THRESHOLD || velocity > 400) {
      onDismiss("right", card);
      return;
    }
    if (offset < -SWIPE_THRESHOLD || velocity < -400) {
      onDismiss("left", card);
    }
  };

  return (
    <motion.article
      {...(isTop
        ? {
            role: "group" as const,
            "aria-roledescription": "Swipeable job card",
            "aria-label": `${card.title} at ${card.company}`,
          }
        : {})}
      className="absolute w-[min(100%,380px)] cursor-grab select-none active:cursor-grabbing"
      style={{
        x,
        rotate: dragVisual.rotate,
        zIndex: stackSize - stackIndex,
      }}
      drag={isTop ? "x" : false}
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={reduceMotion ? 0 : 0.85}
      onDragEnd={onDragEnd}
      initial={reduceMotion ? { opacity: 1 } : { scale: 0.96, opacity: 0 }}
      animate={{
        scale: reduceMotion ? 1 - stackIndex * 0.02 : 1 - stackIndex * 0.045,
        y: reduceMotion ? stackIndex * 6 : stackIndex * 12,
        opacity: stackIndex > 2 ? 0 : 1,
      }}
      transition={
        reduceMotion
          ? { duration: 0.2 }
          : { type: "spring", stiffness: 400, damping: 35 }
      }
    >
      <div className="swipe-card-shadow relative overflow-hidden rounded-3xl border border-border/60 bg-card">
        {isTop && !reduceMotion ? (
          <>
            <motion.span
              className="stamp-apply pointer-events-none absolute top-8 right-5 z-10 rounded-lg px-3 py-1.5 font-bold text-2xl tracking-widest uppercase"
              style={{ opacity: dragVisual.likeOpacity }}
            >
              Apply
            </motion.span>
            <motion.span
              className="stamp-pass pointer-events-none absolute top-8 left-5 z-10 rounded-lg px-3 py-1.5 font-bold text-2xl tracking-widest uppercase"
              style={{ opacity: dragVisual.passOpacity }}
            >
              Pass
            </motion.span>
          </>
        ) : null}

        <div
          className="relative px-5 pt-5 pb-4"
          style={{
            background: `linear-gradient(135deg, ${brand.bg} 0%, oklch(0.98 0.01 252) 70%)`,
          }}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 90% 10%, oklch(0.68 0.19 25 / 0.35), transparent 50%)",
            }}
            aria-hidden
          />
          <div className="relative flex items-start gap-3">
            <div
              className="flex size-14 shrink-0 items-center justify-center rounded-2xl font-heading text-lg font-bold shadow-sm ring-2 ring-white/80"
              style={{ backgroundColor: brand.bg, color: brand.fg }}
            >
              {brand.initials}
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <p className="truncate font-medium text-foreground/80 text-sm">
                {card.company}
              </p>
              <h2 className="mt-0.5 font-heading text-xl leading-snug font-semibold tracking-tight">
                {card.title}
              </h2>
            </div>
          </div>
          <div className="relative mt-4 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-brand-blue px-3 py-1 font-semibold text-primary-foreground text-sm shadow-sm">
              {card.rateLabel}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-border/80 bg-card/90 px-2.5 py-1 text-foreground/80 text-xs backdrop-blur-sm">
              <MapPin className="size-3.5 shrink-0 text-brand-blue" aria-hidden />
              {card.location}
            </span>
          </div>
        </div>

        <div className="space-y-4 px-5 pt-4 pb-5">
          <p className="text-sm leading-relaxed text-foreground/85">{card.summary}</p>
          <ul className="flex flex-wrap gap-1.5">
            {card.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-md border border-brand-blue/15 bg-brand-blue/5 px-2.5 py-1 font-medium text-brand-blue text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  );
}
