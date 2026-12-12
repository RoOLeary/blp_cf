import { ImageResponse } from "next/og";

import { BrandIconMark } from "@/assets/brand-icon-mark";
import { outfitBold } from "@/assets/fonts/outfit-bold";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const outfit = outfitBold();

  return new ImageResponse(<BrandIconMark fontSize={40} />, {
    ...size,
    fonts: [{ name: "Outfit", data: outfit, weight: 700, style: "normal" }],
  });
}
