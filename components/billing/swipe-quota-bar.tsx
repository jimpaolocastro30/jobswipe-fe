"use client";

import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "@/components/ui/progress";

export function SwipeQuotaBar({ value }: { value: number }) {
  return (
    <Progress value={value} className="flex-col gap-2">
      <div className="flex w-full items-center justify-between gap-2">
        <ProgressLabel>Swipe quota (billing period)</ProgressLabel>
        <ProgressValue />
      </div>
    </Progress>
  );
}
