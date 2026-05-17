/** Public Nest API base including `/api/v1` (no trailing slash). */
export function getPublicApiBase(): string {
  return (
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ??
    "https://jobswipe-be.vercel.app/api/v1"
  );
}

/** Socket.IO origin (scheme + host, no path). */
export function getSocketOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SOCKET_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const api = getPublicApiBase();
  return api.replace(/\/api\/v1\/?$/, "");
}

export function getSocketNamespace(): string {
  const ns = process.env.NEXT_PUBLIC_SOCKET_NAMESPACE?.trim();
  return ns ? (ns.startsWith("/") ? ns : `/${ns}`) : "/messaging";
}

export function getSocketPath(): string {
  return process.env.NEXT_PUBLIC_SOCKET_PATH?.trim() || "/socket.io";
}
