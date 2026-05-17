import { apiFetch } from "@/services/api";

export type WalletBalance = {
  _id: string;
  userId: string;
  balanceCents: number;
  currency: string;
  createdAt?: string;
  updatedAt?: string;
};

export type LedgerEntry = {
  _id: string;
  userId: string;
  deltaCents: number;
  type: string;
  description?: string;
  balanceAfterCents: number;
  createdAt?: string;
  updatedAt?: string;
};

export function formatCents(cents: number, currency = "usd"): string {
  const amount = cents / 100;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount);
}

export async function fetchWalletBalance(): Promise<WalletBalance> {
  return apiFetch<WalletBalance>("wallet/balance");
}

export async function fetchWalletLedger(): Promise<LedgerEntry[]> {
  const rows = await apiFetch<LedgerEntry[]>("wallet/ledger");
  return Array.isArray(rows) ? rows : [];
}
