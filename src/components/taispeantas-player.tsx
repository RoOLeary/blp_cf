"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";

export function TaispeantasPlayer({ src }: { src: string }) {
  const t = useTranslations("taispeantas");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialogRef.current?.showModal();
    document.documentElement.style.overflow = "hidden";
    videoRef.current?.play().catch(() => {});
  };

  const onClose = () => {
    document.documentElement.style.overflow = "";
    const video = videoRef.current;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={t("play")}
        className="group relative block aspect-[888/1920] h-[60vh] max-h-[640px] border-4 border-black bg-black focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-red-600"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${src}.jpg`}
          alt=""
          className="size-full object-cover opacity-80 transition-opacity duration-300 group-hover:opacity-100"
        />
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex size-16 items-center justify-center bg-red-600 transition-transform duration-300 group-hover:scale-110 motion-reduce:transition-none">
            <svg aria-hidden viewBox="0 0 24 24" className="ml-1 size-7 fill-white">
              <path d="M6 4l14 8-14 8z" />
            </svg>
          </span>
        </span>
      </button>

      <dialog
        ref={dialogRef}
        onClose={onClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        aria-label={t("videoLabel")}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        <div className="relative">
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={`${src}.jpg`}
            className="aspect-[888/1920] h-[90dvh] w-auto max-w-[calc(100vw-2rem)] border-4 border-black bg-black object-contain"
          >
            <source src={`${src}.mp4`} type="video/mp4" />
            {t("videoFallback")}
          </video>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={t("close")}
            className="absolute top-0 -right-14 flex size-10 items-center justify-center bg-red-600 text-white max-sm:top-2 max-sm:right-2"
          >
            <span className="absolute h-0.5 w-6 rotate-45 bg-white" />
            <span className="absolute h-0.5 w-6 -rotate-45 bg-white" />
          </button>
        </div>
      </dialog>
    </>
  );
}
