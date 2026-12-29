"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ProjectSheet } from "@/components/project-sheet";
import { TargetCursor } from "@/components/target-cursor";
import type { Project } from "@/components/work";

const pad = (n: number) => String(n).padStart(2, "0");

const featured = {
  tile: "[ul:not(:has(button:is(:hover,:focus-visible)))_&]:bg-red-600",
  number: "[ul:not(:has(button:is(:hover,:focus-visible)))_&]:text-white",
  label: "[ul:not(:has(button:is(:hover,:focus-visible)))_&]:opacity-100",
  title: "[ul:not(:has(button:is(:hover,:focus-visible)))_&]:text-red-600",
};

export function CaseStudiesGrid({ projects }: { projects: Project[] }) {
  const t = useTranslations("caseStudies");
  const sheetRef = useRef<HTMLDialogElement>(null);
  const gridRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const sheet = sheetRef.current;
    const onClose = () => setIsOpen(false);
    sheet?.addEventListener("close", onClose);
    return () => sheet?.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = "";
    };
  }, [isOpen]);

  const open = (i: number) => {
    flushSync(() => setActive(i));
    setIsOpen(true);
    sheetRef.current?.showModal();
  };

  return (
    <>
      <ul
        ref={gridRef}
        aria-label={t("ariaLabel")}
        className="case-studies-track -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-y-8 lg:overflow-visible lg:px-0 lg:py-0 [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, i) => (
          <li
            key={project.id}
            className="w-[80%] shrink-0 snap-start sm:w-[45%] md:w-[42%] lg:w-auto"
          >
            <button
              type="button"
              onClick={() => open(i)}
              aria-haspopup="dialog"
              className="case-study-card group block w-full cursor-pointer text-left focus-visible:outline-none"
            >
              <div
                className={`case-study-art shimmer cursor-target relative mb-4 flex aspect-square items-center justify-center overflow-hidden bg-neutral-100 transition-colors duration-300 group-hover:bg-red-600 group-focus-visible:bg-red-600 group-focus-visible:ring-4 group-focus-visible:ring-red-600 group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-black ${i === 0 ? featured.tile : ""}`}
              >
                {project.coverVideo ? (
                  <video
                    src={project.coverVideo}
                    poster={project.cover}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden
                    className="absolute inset-0 z-0 h-full w-full object-cover transition-opacity duration-300 ease-in-out group-hover:opacity-25 group-focus-visible:opacity-25"
                  />
                ) : (
                  project.cover && (
                    <Image
                      src={project.cover}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 80vw"
                      className="z-0 object-cover transition-opacity duration-300 ease-in-out group-hover:opacity-25 group-focus-visible:opacity-25"
                    />
                  )
                )}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-[1] bg-black/20 transition-opacity duration-300 ease-in-out group-hover:opacity-0 group-focus-visible:opacity-0"
                />
                <span
                  className={`relative z-[2] text-8xl font-bold tracking-tighter text-red-600 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white ${i === 0 ? featured.number : ""}`}
                >
                  {pad(i + 1)}
                </span>
                <span
                  className={`absolute right-[12%] bottom-[12%] left-[12%] z-[2] text-sm tracking-widest text-white uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100 ${i === 0 ? featured.label : ""}`}
                >
                  {t("moreInfo")}
                </span>
              </div>
              <h3
                className={`mb-2 text-xl font-bold transition-colors duration-300 group-hover:text-red-600 group-focus-visible:text-red-600 ${i === 0 ? featured.title : ""}`}
              >
                {project.title}
              </h3>
              <p className="text-neutral-400">{project.description}</p>
            </button>
          </li>
        ))}
      </ul>
      <TargetCursor container={gridRef} />
      <ProjectSheet
        ref={sheetRef}
        projects={projects}
        index={active}
        onIndexChange={setActive}
      />
    </>
  );
}
