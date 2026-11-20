import { readFileSync } from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

function readLogoDataUri() {
  const candidates = ["yellow-fiber-wordmark-og.png", "yellow-fiber-wordmark.png"];

  for (const file of candidates) {
    try {
      return `data:image/png;base64,${readFileSync(
        path.join(process.cwd(), "public", "brand", file)
      ).toString("base64")}`;
    } catch {
      continue;
    }
  }

  return null;
}

const logo = readLogoDataUri();

export const alt = "Yellow Fiber — internet fiber untuk rumah dan bisnis";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFFFF",
          color: "#1F3D63",
          padding: "64px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            position: "absolute",
            width: "720px",
            height: "170px",
            borderRadius: "999px",
            background: "#FFCC03",
            transform: "rotate(-14deg)",
            right: "-230px",
            bottom: "-80px"
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "620px",
            height: "120px",
            borderRadius: "999px",
            background: "#00ABE4",
            transform: "rotate(-10deg)",
            right: "-170px",
            bottom: "-128px",
            opacity: 0.9
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "900px",
            height: "54px",
            borderRadius: "999px",
            background: "#DBE8F1",
            transform: "rotate(-17deg)",
            right: "-230px",
            bottom: "34px",
            opacity: 0.95
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "12px", position: "relative" }}>
          <div style={{ width: "56px", height: "8px", borderRadius: "999px", background: "#FFCC03" }} />
          <div style={{ fontSize: "22px", color: "#5B6675" }}>PT. Bina Solusi Sejahtera</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", position: "relative" }}>
          {logo ? (
            <img
              src={logo}
              width={500}
              height={91}
              alt="Yellow Fiber"
              style={{ width: "500px", height: "91px", objectFit: "contain", objectPosition: "left" }}
            />
          ) : (
            <div style={{ fontSize: "64px", fontWeight: 700, color: "#FFCC03" }}>Yellow Fiber</div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: "2px", fontSize: "25px", lineHeight: 1.1 }}>
            <span style={{ color: "#1F3D63" }}>Beyond Every</span>
            <span style={{ color: "#3D8AC9" }}>Connection</span>
          </div>
          <div style={{ marginTop: "18px", fontSize: "46px", lineHeight: 1.06, letterSpacing: "-1.5px", maxWidth: "900px" }}>
            Internet rumah yang serius.
          </div>
        </div>
      </div>
    ),
    size
  );
}
