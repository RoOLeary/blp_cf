"use client";

import type { CSSProperties } from "react";
import { useSyncExternalStore } from "react";
import { usePathname } from "@/i18n/navigation";

// 1 Dec through Nollaig na mBan (6 Jan).
function isFestiveSeason(date: Date) {
  const month = date.getMonth();
  return month === 11 || (month === 0 && date.getDate() <= 6);
}

const subscribe = () => () => {};

function useFestiveSeason() {
  const pathname = usePathname();
  const festive = useSyncExternalStore(
    subscribe,
    () => isFestiveSeason(new Date()),
    () => false,
  );
  return festive && !pathname.startsWith("/cv-resume");
}

// * star, G foliage, r/y baubles, T trunk
const TREE = [
  "......*......",
  ".....***.....",
  "......*......",
  "......G......",
  ".....GGG.....",
  "....GrGGG....",
  "...GGGGGyG...",
  "....GGGGG....",
  "...GyGGGGG...",
  "..GGGGGGrGG..",
  "...GGGGGGG...",
  "..GGrGGGGyG..",
  ".GGGGGGGGGGG.",
  "GGyGGGGGGrGGG",
  ".....TTT.....",
];

const PX = 2;
const FILL: Record<string, string> = {
  "*": "#facc15",
  G: "#16a34a",
  r: "#dc2626",
  y: "#facc15",
  T: "#78350f",
};

let baubleIndex = 0;
const treePixels = TREE.flatMap((row, y) => {
  const lastFoliage = Math.max(
    row.lastIndexOf("G"),
    row.lastIndexOf("r"),
    row.lastIndexOf("y"),
  );
  return row.split("").flatMap((c, x) => {
    if (c === ".") return [];
    const shaded = c === "G" && x >= lastFoliage - 1;
    const bauble = c === "r" || c === "y";
    return [
      {
        x,
        y,
        fill: shaded ? "#15803d" : FILL[c],
        className: bauble ? "xmas-bauble" : c === "*" ? "xmas-star" : undefined,
        delay: bauble ? `${(baubleIndex++ % 4) * 0.4}s` : undefined,
      },
    ];
  });
});

export function PixelTree() {
  const festive = useFestiveSeason();
  if (!festive) return null;

  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${TREE[0].length} ${TREE.length}`}
      width={TREE[0].length * PX}
      height={TREE.length * PX}
      shapeRendering="crispEdges"
      className="shrink-0"
    >
      {treePixels.map(({ x, y, fill, className, delay }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={1}
          height={1}
          fill={fill}
          className={className}
          style={delay ? { animationDelay: delay } : undefined}
        />
      ))}
    </svg>
  );
}

// Two rows of mounds with mismatched spacing so the repeat isn't obvious, on a solid base.
const DRIFT_BACKGROUND = [
  "radial-gradient(20px 6px at 50% 100%, #fff 96%, transparent) 0 100% / 40px 8px repeat-x",
  "radial-gradient(30px 8px at 50% 100%, #fff 96%, transparent) 17px 100% / 66px 8px repeat-x",
  "linear-gradient(#fff, #fff) 0 100% / 100% 2px no-repeat",
].join(", ");

export function SnowDrift() {
  const festive = useFestiveSeason();
  if (!festive) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-2"
      style={{ background: DRIFT_BACKGROUND }}
    />
  );
}

const FLAKE_COUNT = 48;

export function Snow({
  fall = "68px",
  slowdown = 1,
  flakeClassName = "bg-neutral-300",
}: {
  fall?: string;
  slowdown?: number;
  flakeClassName?: string;
}) {
  const festive = useFestiveSeason();
  if (!festive) return null;

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ "--fall": fall } as CSSProperties}
    >
      {Array.from({ length: FLAKE_COUNT }, (_, i) => (
        <span
          key={i}
          className={`xmas-flake absolute -top-1 ${flakeClassName}`}
          style={
            {
              left: `${((i * 37) % 100) + (i % 3) * 0.3}%`,
              width: i % 4 === 0 ? 3 : 2,
              height: i % 4 === 0 ? 3 : 2,
              "--fall-duration": `${(3 + ((i * 13) % 7) * 0.5) * slowdown}s`,
              "--fall-delay": `${-((i * 7) % 23) * 0.3 * slowdown}s`,
              "--drift": `${(i % 2 ? 1 : -1) * (4 + (i % 5) * 2)}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const BULB_COLORS = ["#dc2626", "#fbbf24", "#10b981", "#0ea5e9"];
const BULB_COUNT = 64;

export function ChristmasLights() {
  const festive = useFestiveSeason();
  if (!festive) return null;

  return (
    <div
      aria-hidden
      className="xmas-wire pointer-events-none absolute inset-x-0 top-full flex h-7 overflow-hidden"
    >
      {Array.from({ length: BULB_COUNT }, (_, i) => (
        <div
          key={i}
          className="flex w-12 shrink-0 flex-col items-center pt-[7px]"
        >
          <span className="h-[3px] w-[4px] bg-black" />
          <span
            className="xmas-bulb h-[9px] w-[6px] rounded-full"
            style={
              {
                color: BULB_COLORS[i % BULB_COLORS.length],
                "--twinkle-delay": `${((i * 7) % 11) * 0.18}s`,
                "--twinkle-duration": `${1.4 + (i % 3) * 0.5}s`,
              } as CSSProperties
            }
          />
        </div>
      ))}
    </div>
  );
}
