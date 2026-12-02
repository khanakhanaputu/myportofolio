import { ImageResponse } from "next/og";
import { hero, profile } from "@/lib/content";

/** the link preview on WhatsApp, LinkedIn and others: the hero's red headline on white */
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  const [first, ...rest] = [hero.headline.slice(0, -1).join(" "), hero.headline.at(-1)];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#ffffff",
          color: "#131313",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30 }}>
          <span style={{ fontWeight: 700 }}>{profile.name}</span>
          <span>{profile.location}</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            color: "#ef2936",
            fontSize: 104,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
          }}
        >
          <span>{first}</span>
          <span>{rest.join(" ")}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
          <div style={{ width: 56, height: 56, background: "#ef2936" }} />
          <span>{profile.role}</span>
        </div>
      </div>
    ),
    size,
  );
}
