import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { COUPLE, EVENT } from "@/lib/constants";
import { loadFrauncesItalic } from "@/lib/ogFont";

export const alt = `${COUPLE.groom.full} & ${COUPLE.bride.full} — Wedding Reception, ${EVENT.day}, ${EVENT.date}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const svgDataUri = async (name: string) =>
  `data:image/svg+xml;base64,${(await readFile(join(process.cwd(), "public", "art", `${name}.svg`))).toString("base64")}`;

export default async function Image() {
  const [left, right, bottom, font] = await Promise.all([
    svgDataUri("corner-left"),
    svgDataUri("corner-right"),
    svgDataUri("garland-bottom"),
    loadFrauncesItalic(),
  ]);
  const serif = font ? "Fraunces" : "serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #fbf8f2 0%, #f3eadb 100%)",
          position: "relative",
          color: "#2b2a25",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={left} width={480} height={315} style={{ position: "absolute", top: 0, left: 0 }} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={right} width={480} height={315} style={{ position: "absolute", top: 0, right: 0 }} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={bottom} width={1000} height={275} style={{ position: "absolute", bottom: -120, left: 100 }} alt="" />

        <div
          style={{
            display: "flex",
            width: 112,
            height: 112,
            borderRadius: 56,
            border: "1.5px solid rgba(168,132,79,0.6)",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: serif,
            fontSize: 40,
            marginBottom: 24,
          }}
        >
          M<span style={{ color: "#a8844f", fontSize: 28, margin: "0 3px" }}>&amp;</span>M
        </div>
        <div style={{ fontSize: 20, letterSpacing: 6, textTransform: "uppercase", color: "#5f7356" }}>
          {EVENT.occasion}
        </div>
        <div style={{ display: "flex", fontFamily: serif, fontSize: 76, marginTop: 10 }}>
          {COUPLE.groom.short} <span style={{ color: "#a8844f", margin: "0 22px" }}>&amp;</span> {COUPLE.bride.short}
        </div>
        <div style={{ fontSize: 26, color: "#5f5b52", marginTop: 14 }}>
          {`${EVENT.day}, ${EVENT.date} · ${EVENT.time} · ${EVENT.venue.name}`}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: font ? [{ name: "Fraunces", data: font, style: "italic", weight: 400 }] : undefined,
    }
  );
}
