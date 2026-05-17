"use client";

import { useQuery } from "@tanstack/react-query";

import { fetchPublishedJobs } from "@/lib/api/jobs";
import { demoJobCards } from "@/lib/demo-jobs";
import type { JobSwipeCard } from "@/types/models";

export function useJobsDeck() {
  const query = useQuery({
    queryKey: ["jobs", "published"],
    queryFn: fetchPublishedJobs,
    staleTime: 60_000,
  });

  const cards: JobSwipeCard[] =
    query.data && query.data.length > 0 ? query.data : demoJobCards;

  return {
    cards,
    isLoading: query.isLoading,
    isError: query.isError,
    usingDemoFallback: !query.isLoading && (query.data?.length ?? 0) === 0,
    refetch: query.refetch,
  };
}
