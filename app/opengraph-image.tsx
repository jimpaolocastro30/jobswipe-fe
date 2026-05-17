import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "JobSwipe — Swipe-based freelance and hiring";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          background: "linear-gradient(135deg, #0a0a0a 0%, #262626 55%, #171717 100%)",
          color: "#fafafa",
          fontFamily:
            "ui-sans-serif, system-ui, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 64,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          JobSwipe
        </div>
        <div
          style={{
            marginTop: 20,
            fontSize: 32,
            fontWeight: 500,
            color: "#a3a3a3",
            maxWidth: 900,
            lineHeight: 1.35,
          }}
        >
          Swipe-based matching for freelancers, job seekers, and hiring teams.
        </div>
        <div
          style={{
            marginTop: 48,
            fontSize: 22,
            color: "#737373",
          }}
        >
          jobswipe · Next.js · Vercel
        </div>
      </div>
    ),
    { ...size },
  );
}
