import { apiFetch } from "@/services/api";

export type MatchUser = {
  _id: string;
  id?: string;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
};

export type Match = {
  _id: string;
  id?: string;
  userIds: (string | MatchUser)[];
  createdAt?: string;
};

export function matchId(m: Match): string {
  return m.id ?? m._id;
}

export function peerFromMatch(m: Match, currentUserId: string): MatchUser | null {
  for (const u of m.userIds) {
    const id = typeof u === "string" ? u : (u.id ?? u._id);
    if (id && id !== currentUserId) {
      return typeof u === "string" ? { _id: u, id: u } : u;
    }
  }
  return null;
}

export function peerDisplayName(peer: MatchUser | null): string {
  if (!peer) return "Unknown";
  const name = [peer.firstName, peer.lastName].filter(Boolean).join(" ");
  return name || peer.email || peer._id;
}

export async function fetchMatches(): Promise<Match[]> {
  const rows = await apiFetch<Match[]>("matches");
  return Array.isArray(rows) ? rows : [];
}
