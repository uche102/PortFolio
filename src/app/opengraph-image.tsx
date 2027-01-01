import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#090a0c",
        color: "#ece9e2",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        fontFamily: "sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(to right, rgba(236,233,226,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(236,233,226,0.05) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: "0.2em", color: "#e0a958" }}>
          NU. / PORTFOLIO
        </div>
        <div style={{ fontSize: 18, letterSpacing: "0.15em", color: "#9b9a94" }}>
          GITHUB.COM/UCHE102
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            fontSize: 92,
            fontWeight: 600,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          {site.name}
        </div>
        <div style={{ fontSize: 30, color: "#e0a958", letterSpacing: "0.02em" }}>
          Full-Stack Software Developer · Blockchain &amp; Web3 Specialist
        </div>
        <div
          style={{
            fontSize: 22,
            color: "#9b9a94",
            maxWidth: 900,
            lineHeight: 1.5,
          }}
        >
          Scalable web applications and blockchain-powered systems — React, TypeScript, Solidity,
          GenLayer and Stellar/Soroban.
        </div>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderTop: "1px solid rgba(236,233,226,0.14)",
          paddingTop: 24,
          fontSize: 18,
          color: "#6b6b66",
          letterSpacing: "0.12em",
        }}
      >
        <span>ENGINEERING · SMART CONTRACTS · WEB3</span>
        <span>2027</span>
      </div>
    </div>,
    size,
  );
}
