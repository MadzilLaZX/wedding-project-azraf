import { ImageResponse } from "next/og";
import { loadFrauncesItalic } from "@/lib/ogFont";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const font = await loadFrauncesItalic();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#fbf8f2",
          color: "#2b2a25",
          fontFamily: font ? "Fraunces" : "serif",
          fontSize: 58,
        }}
      >
        M<span style={{ color: "#a8844f", fontSize: 40, margin: "0 4px" }}>&amp;</span>M
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Fraunces", data: font, style: "italic", weight: 400 }] : undefined,
    }
  );
}
