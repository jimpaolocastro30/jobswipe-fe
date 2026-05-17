import { apiFetch } from "@/services/api";

export type Conversation = {
  _id: string;
  id?: string;
  participantIds?: string[];
  peer?: { id?: string; email?: string; firstName?: string; lastName?: string };
  lastMessagePreview?: string;
  updatedAt?: string;
  unreadCount?: number;
};

export type Message = {
  _id: string;
  id?: string;
  conversationId: string;
  senderId: string;
  body: string;
  createdAt?: string;
};

export function conversationId(c: Conversation): string {
  return c.id ?? c._id;
}

export function conversationTitle(c: Conversation): string {
  if (c.peer) {
    const name = [c.peer.firstName, c.peer.lastName].filter(Boolean).join(" ");
    return name || c.peer.email || "Conversation";
  }
  return `Thread ${conversationId(c).slice(-6)}`;
}

export async function fetchConversations(): Promise<Conversation[]> {
  const rows = await apiFetch<Conversation[]>("messaging/conversations");
  return Array.isArray(rows) ? rows : [];
}

export async function fetchMessages(
  convId: string,
  limit = 30,
): Promise<Message[]> {
  const rows = await apiFetch<Message[]>(
    `messaging/conversations/${convId}/messages?limit=${limit}&markRead=true`,
  );
  return Array.isArray(rows) ? rows : [];
}

export async function openConversation(peerUserId: string): Promise<Conversation> {
  return apiFetch<Conversation>("messaging/conversations", {
    method: "POST",
    json: { peerUserId },
  });
}

export function messageToChat(m: Message): {
  id: string;
  text: string;
  at: number;
  from?: string;
} {
  const id = m.id ?? m._id;
  const at = m.createdAt ? Date.parse(m.createdAt) : Date.now();
  return {
    id,
    text: m.body,
    at: Number.isFinite(at) ? at : Date.now(),
    from: m.senderId,
  };
}
