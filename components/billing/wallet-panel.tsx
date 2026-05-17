"use client";

import { useQuery } from "@tanstack/react-query";

import { formatApiMessage } from "@/lib/api/format-message";
import {
  fetchWalletBalance,
  fetchWalletLedger,
  formatCents,
} from "@/lib/api/wallet";
import { ApiError } from "@/services/api";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

function ledgerTypeLabel(type: string): string {
  return type.replace(/_/g, " ");
}

export function WalletPanel() {
  const balanceQuery = useQuery({
    queryKey: ["wallet", "balance"],
    queryFn: fetchWalletBalance,
  });
  const ledgerQuery = useQuery({
    queryKey: ["wallet", "ledger"],
    queryFn: fetchWalletLedger,
    enabled: balanceQuery.isSuccess,
  });

  const authRequired =
    balanceQuery.error instanceof ApiError && balanceQuery.error.status === 401;

  if (authRequired) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Wallet</CardTitle>
          <CardDescription>
            Sign in to view balance and ledger from{" "}
            <code className="rounded bg-muted px-1 text-xs">GET /wallet/balance</code>.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (balanceQuery.isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Wallet</CardTitle>
          <CardDescription>Loading wallet from API…</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (balanceQuery.isError) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Wallet</CardTitle>
          <CardDescription className="text-destructive">
            {formatApiMessage(balanceQuery.error, "Could not load wallet.")}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  const wallet = balanceQuery.data!;
  const ledger = ledgerQuery.data ?? [];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Wallet</CardTitle>
        <CardDescription>
          Live data from jobswipe-be. Amounts in USD cents.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <p className="text-muted-foreground text-xs">Available balance</p>
          <p className="font-heading text-3xl font-semibold tabular-nums">
            {formatCents(wallet.balanceCents, wallet.currency)}
          </p>
        </div>

        <div>
          <p className="mb-2 font-medium text-sm">Recent ledger</p>
          {ledgerQuery.isLoading ? (
            <p className="text-muted-foreground text-sm">Loading transactions…</p>
          ) : ledger.length === 0 ? (
            <p className="text-muted-foreground text-sm">No transactions yet.</p>
          ) : (
            <ul className="divide-y rounded-lg border text-sm">
              {ledger.map((row) => (
                <li
                  key={row._id}
                  className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="font-medium capitalize">
                      {ledgerTypeLabel(row.type)}
                    </p>
                    {row.description ? (
                      <p className="truncate text-muted-foreground text-xs">
                        {row.description}
                      </p>
                    ) : null}
                  </div>
                  <div className="text-right tabular-nums">
                    <p
                      className={cn(
                        "font-medium",
                        row.deltaCents >= 0
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400",
                      )}
                    >
                      {row.deltaCents >= 0 ? "+" : ""}
                      {formatCents(row.deltaCents, wallet.currency)}
                    </p>
                    <p className="text-muted-foreground text-xs">
                      Bal {formatCents(row.balanceAfterCents, wallet.currency)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
