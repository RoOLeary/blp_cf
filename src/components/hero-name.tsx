"use client";

import { useRef } from "react";
import { TargetCursor } from "@/components/target-cursor";

export function HeroName() {
  const ref = useRef<HTMLParagraphElement>(null);

  return (
    <>
      <p
        ref={ref}
        className="group mt-[clamp(1.5rem,9cqw,3.75rem)] ml-[clamp(0.24rem,2.2cqw,0.9rem)] flex w-fit items-center font-mono text-lg whitespace-nowrap md:text-2xl"
      >
        <span lang="ga" className="cursor-target">
          Rónán Ó Laoire
        </span>
        <span
          aria-hidden
          className="inline-block max-w-0 overflow-hidden text-white/50 transition-[max-width] duration-700 ease-[steps(16)] group-has-[.cursor-target:hover]:max-w-[16ch]"
        >
          &nbsp;(Ronan O&apos;Leary)
        </span>
        <span
          aria-hidden
          className="ml-[0.1em] inline-block h-[1.1em] w-[0.6em] bg-red-600 motion-safe:animate-blink"
        />
      </p>
      <TargetCursor container={ref} />
    </>
  );
}
