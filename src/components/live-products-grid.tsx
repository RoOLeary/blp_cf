"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ProjectSheet } from "@/components/project-sheet";
import type { Project } from "@/components/work";

const pad = (n: number) => String(n).padStart(2, "0");

export type LiveProductCard = {
  id: string;
  href: string;
  image: string;
  coverVideo?: string;
  project?: Project;
};

function CardChrome({
  index,
  product,
  hoverLabel,
  title,
  tagline,
}: {
  index: number;
  product: LiveProductCard;
  hoverLabel: string;
  title: string;
  tagline: string;
}) {
  return (
    <>
      <div className="live-product-art shimmer relative mb-4 flex aspect-square items-center justify-center overflow-hidden bg-neutral-100 group-hover:bg-red-600 group-focus-visible:bg-red-600">
        {product.coverVideo ? (
          <video
            src={product.coverVideo}
            poster={product.image}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden
            className="absolute inset-0 z-0 h-full w-full object-contain py-[6%] drop-shadow-xl transition-opacity duration-300 ease-in-out group-hover:opacity-25 group-focus-visible:opacity-25"
          />
        ) : (
          <Image
            src={product.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 80vw"
            className="z-0 object-contain py-[6%] drop-shadow-xl transition-opacity duration-300 ease-in-out group-hover:opacity-25 group-focus-visible:opacity-25"
          />
        )}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1] bg-black/20 transition-opacity duration-300 ease-in-out group-hover:opacity-0 group-focus-visible:opacity-0"
        />
        <span
          aria-hidden
          className="relative z-[2] text-8xl font-bold tracking-tighter text-red-600 transition-colors duration-300 ease-in-out group-hover:text-white group-focus-visible:text-white"
        >
          {pad(index + 1)}
        </span>
        <span className="absolute right-[12%] bottom-[12%] left-[12%] z-[2] truncate font-mono text-sm font-medium text-white underline decoration-2 underline-offset-4 opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-100 group-focus-visible:opacity-100">
          {hoverLabel}
        </span>
      </div>
      <h3 className="mb-2 text-xl font-bold transition-colors duration-300 ease-in-out group-hover:text-red-600 group-focus-visible:text-red-600">
        {title}
      </h3>
      <p className="text-neutral-400">{tagline}</p>
    </>
  );
}

export function LiveProductsGrid({ products }: { products: LiveProductCard[] }) {
  const t = useTranslations("liveProducts");
  const sheetRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const sheetProjects = products
    .map((product) => product.project)
    .filter((project): project is Project => Boolean(project));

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

  const open = (projectId: string) => {
    const index = sheetProjects.findIndex((project) => project.id === projectId);
    if (index < 0) return;
    flushSync(() => setActive(index));
    setIsOpen(true);
    sheetRef.current?.showModal();
  };

  return (
    <>
      <ul
        aria-label={t("ariaLabel")}
        className="live-products-track -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-y-8 lg:overflow-visible lg:px-0 lg:py-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden"
      >
        {products.map((product, index) => {
          const title = t(`${product.id}.name`);
          const tagline = t(`${product.id}.tagline`);
          const hoverLabel = product.project
            ? t("moreInfo")
            : `${t(`${product.id}.linkLabel`)} ↗`;

          const body = (
            <CardChrome
              index={index}
              product={product}
              hoverLabel={hoverLabel}
              title={title}
              tagline={tagline}
            />
          );

          return (
            <li
              key={product.id}
              className="w-[80%] shrink-0 snap-start sm:w-[45%] md:w-[42%] lg:w-auto"
            >
              {product.project ? (
                <button
                  type="button"
                  onClick={() => open(product.id)}
                  aria-haspopup="dialog"
                  className="live-product-card group block w-full cursor-pointer text-left focus-visible:outline-none"
                >
                  {body}
                </button>
              ) : (
                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-product-card group block w-full focus-visible:outline-none"
                >
                  {body}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      {sheetProjects.length > 0 && (
        <ProjectSheet
          ref={sheetRef}
          projects={sheetProjects}
          index={active}
          onIndexChange={setActive}
        />
      )}
    </>
  );
}
