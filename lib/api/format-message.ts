export function formatApiMessage(json: unknown, fallback = "Request failed"): string {
  if (!json || typeof json !== "object") return fallback;
  const message = (json as { message?: unknown }).message;
  if (typeof message === "string") return message;
  if (Array.isArray(message)) {
    return message.map((m) => String(m)).join(", ");
  }
  return fallback;
}
