"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

export type GalleryImage = {
  src: string;
  alt: string;
  caption?: ReactNode;
};

type Props = {
  label?: string;
  images: GalleryImage[];
  alwaysCarousel?: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");

function Thumb({
  image,
  onOpen,
  priority,
}: {
  image: GalleryImage;
  onOpen: () => void;
  priority?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative aspect-[390/844] w-full overflow-hidden rounded-[0_10%] border-2 border-black bg-neutral-100 text-left transition-colors hover:border-red-600 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-red-600"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(min-width: 768px) 25vw, 100vw"
        className="object-contain py-[6%] transition-transform duration-300 group-hover:scale-[1.02]"
        priority={priority}
      />
    </button>
  );
}

function CarouselControls({
  current,
  total,
  onGo,
  imageKeys,
}: {
  current: number;
  total: number;
  onGo: (i: number) => void;
  imageKeys: string[];
}) {
  const t = useTranslations("carousel");
  return (
    <div className="mt-4 flex w-full items-center gap-4">
      <p className="w-16 shrink-0 text-sm tracking-widest tabular-nums">
        {pad(current + 1)} / {pad(total)}
      </p>
      <div className="flex flex-1 gap-1">
        {imageKeys.map((key, i) => (
          <button
            key={key}
            type="button"
            onClick={() => onGo(i)}
            aria-label={t("show", { number: i + 1 })}
            aria-current={i === current}
            className="group flex h-6 flex-1 items-center"
          >
            <span
              className={`h-1 w-full transition-colors duration-300 ${
                i === current
                  ? "bg-red-600"
                  : "bg-black/15 group-hover:bg-black/40"
              }`}
            />
          </button>
        ))}
      </div>
      <div className="flex gap-1">
        <button
          type="button"
          onClick={() => onGo(current - 1)}
          aria-label={t("previous")}
          className="flex h-10 w-10 items-center justify-center border-2 border-black transition-colors hover:bg-black hover:text-white"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => onGo(current + 1)}
          aria-label={t("next")}
          className="flex h-10 w-10 items-center justify-center border-2 border-black transition-colors hover:bg-black hover:text-white"
        >
          →
        </button>
      </div>
    </div>
  );
}

function Carousel({
  images,
  onOpen,
  ariaLabel,
}: {
  images: GalleryImage[];
  onOpen: (index: number) => void;
  ariaLabel: string;
}) {
  const t = useTranslations("carousel");
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const go = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = (i + images.length) % images.length;
      track.scrollTo({ left: target * track.clientWidth, behavior: "smooth" });
    },
    [images.length],
  );

  return (
    <div
      className="w-full"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div
        ref={trackRef}
        tabIndex={0}
        onScroll={(e) => {
          const el = e.currentTarget;
          setCurrent(Math.round(el.scrollLeft / el.clientWidth));
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(current + 1);
          if (e.key === "ArrowLeft") go(current - 1);
        }}
        className="flex aspect-[390/844] w-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-red-600 [&::-webkit-scrollbar]:hidden"
      >
        {images.map((image, i) => (
          <figure
            key={image.src}
            role="group"
            aria-roledescription="slide"
            aria-label={t("slide", { current: i + 1, total: images.length })}
            className="h-full w-full shrink-0 snap-start"
          >
            <Thumb
              image={image}
              onOpen={() => onOpen(i)}
              priority={i === 0}
            />
          </figure>
        ))}
      </div>
      {images.length > 1 && (
        <CarouselControls
          current={current}
          total={images.length}
          onGo={go}
          imageKeys={images.map((img) => img.src)}
        />
      )}
      {images[current]?.caption && (
        <p className="mt-4 text-sm leading-snug text-black/80">
          {images[current].caption}
        </p>
      )}
    </div>
  );
}

export function GalleryGrid({ label, images, alwaysCarousel = false }: Props) {
  const t = useTranslations("carousel");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const active = index !== null ? images[index] : null;

  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (index === null || !dialog) return;
    if (!dialog.open) dialog.showModal();
  }, [index]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setIndex(null);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") {
        setIndex((i) =>
          i === null ? null : (i - 1 + images.length) % images.length,
        );
      }
      if (e.key === "ArrowRight") {
        setIndex((i) => (i === null ? null : (i + 1) % images.length));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, images.length]);

  const regionLabel = label ?? t("label");

  return (
    <>
      <div className="my-10 border-2 border-black">
        {label && (
          <p className="border-b-2 border-black bg-black px-4 py-2 text-xs font-bold tracking-widest text-white uppercase">
            {label}
          </p>
        )}
        <div className="bg-white p-4 md:p-6">
          {alwaysCarousel ? (
            <Carousel images={images} onOpen={setIndex} ariaLabel={regionLabel} />
          ) : (
            <>
              <div className="md:hidden">
                <Carousel images={images} onOpen={setIndex} ariaLabel={regionLabel} />
              </div>
              <div className="hidden gap-4 md:grid md:grid-cols-3">
                {images.map((image, i) => (
                  <div key={image.src} className="flex flex-col gap-3">
                    <Thumb
                      image={image}
                      onOpen={() => setIndex(i)}
                      priority={i < 3}
                    />
                    {image.caption && (
                      <p className="text-sm leading-snug text-black/80">
                        {image.caption}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby="gallery-modal-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="fixed inset-0 z-50 m-0 h-dvh w-dvw max-h-none max-w-none border-0 bg-black/90 p-0 backdrop:bg-black"
      >
        {active && index !== null && (
          <div className="relative flex h-full w-full flex-col">
            <div className="flex shrink-0 items-center justify-between gap-4 px-4 py-3 text-white">
              <p
                id="gallery-modal-title"
                className="line-clamp-1 flex-1 text-sm font-medium"
              >
                {active.alt}
              </p>
              {images.length > 1 && (
                <span className="text-xs tracking-widest tabular-nums">
                  {pad(index + 1)} / {pad(images.length)}
                </span>
              )}
              <button
                type="button"
                onClick={close}
                aria-label="Close image"
                className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-white text-lg transition-colors hover:bg-white hover:text-black"
              >
                ×
              </button>
            </div>

            <div className="relative min-h-0 flex-1 px-4 pb-4">
              <Image
                src={active.src}
                alt={active.alt}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setIndex((index - 1 + images.length) % images.length)
                    }
                    aria-label={t("previous")}
                    className="absolute top-1/2 left-2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border-2 border-white bg-black/50 text-white transition-colors hover:bg-white hover:text-black"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => setIndex((index + 1) % images.length)}
                    aria-label={t("next")}
                    className="absolute top-1/2 right-2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border-2 border-white bg-black/50 text-white transition-colors hover:bg-white hover:text-black"
                  >
                    →
                  </button>
                </>
              )}
            </div>

            {active.caption && (
              <p className="shrink-0 border-t border-white/20 px-4 py-3 text-center text-sm leading-snug text-white/90">
                {active.caption}
              </p>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}