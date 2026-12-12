import { writeFileSync, mkdirSync } from "fs";
import { join } from "path";
import { ImageResponse } from "next/og";
import { outfitBold } from "../src/assets/fonts/outfit-bold";

const RED = "#dc2626";
const TAGLINE =
  "Nuálaíocht dhigiteach sa ré ghníomhaireach. Paisean, cruinneas...agus beagáinín draíocht.";
async function main() {
  const outfit = outfitBold();
  const image = new ImageResponse(
    (
      <div
        style={{
          width: "600px",
          height: "600px",
          display: "flex",
          flexDirection: "column",
          background: "#000000",
          color: "#ffffff",
          fontFamily: "Outfit",
          borderBottom: `8px solid ${RED}`,
          padding: "48px 40px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 0.85,
            letterSpacing: "-0.05em",
          }}
        >
          <span>busy</span>
          <span style={{ color: RED }}>little</span>
          <span style={{ display: "flex", alignItems: "flex-end" }}>
            pixels
            <span
              style={{
                width: 12,
                height: 12,
                marginLeft: 4,
                marginBottom: 8,
                background: RED,
              }}
            />
          </span>
        </div>
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              display: "flex",
              paddingLeft: 16,
              borderLeft: `6px solid ${RED}`,
              fontSize: 21,
              lineHeight: 1.38,
              color: "rgba(255,255,255,0.9)",
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            {TAGLINE}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: "#ffffff",
            }}
          >
            https://busy
            <span style={{ color: RED }}>little</span>
            pixels.com
          </div>
        </div>
      </div>
    ),
    {
      width: 600,
      height: 600,
      fonts: [{ name: "Outfit", data: outfit, weight: 700, style: "normal" }],
    },
  );

  const outDir = join(process.cwd(), "public", "downloads");
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "busylittlepixels-ad-600-ga.png");
  writeFileSync(outPath, Buffer.from(await image.arrayBuffer()));
  console.log(`Wrote ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});