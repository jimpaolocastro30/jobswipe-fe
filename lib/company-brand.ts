/** Stable accent for company avatars from name hash. */
export function companyAccent(name: string): {
  bg: string;
  fg: string;
  initials: string;
} {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  const hue = Math.abs(hash) % 360;
  return {
    bg: `oklch(0.92 0.06 ${hue})`,
    fg: `oklch(0.38 0.14 ${hue})`,
    initials: name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join(""),
  };
}
