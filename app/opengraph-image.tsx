import { siteConfig } from "@/lib/metadata";
import { ImageResponse } from "next/og";

export const alt = "Antony Sabu, cyber security student";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TAGS = [
  "Threat detection",
  "Incident response",
  "Digital forensics",
  "SIEM",
];

export default function OpengraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          color: "#fafafa",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#a3a3a3" }}>
          {new URL(siteConfig.url).host}
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>
            Antony Sabu
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 16,
              fontSize: 40,
              color: "#d4d4d4",
            }}
          >
            Cyber security student. Finding how systems break.
          </div>
        </div>

        <div style={{ display: "flex" }}>
          {TAGS.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                marginRight: 16,
                padding: "10px 22px",
                fontSize: 26,
                color: "#fafafa",
                border: "2px solid #404040",
                borderRadius: 999,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
