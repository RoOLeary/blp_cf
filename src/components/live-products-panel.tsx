import { getTranslations } from "next-intl/server";

const products = [
  { id: "cogar", href: "https://cogar.ie" },
  { id: "comhdhail", href: "https://comhdail.busylittlepixels.com/" },
  { id: "cisean", href: "https://cisean.busylittlepixels.com/" },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

export async function LiveProductsPanel() {
  const t = await getTranslations("liveProducts");

  return (
    <section
      aria-labelledby="live-products-heading"
      className="border-t-8 border-red-600 bg-white text-black"
    >
      <div className="flex flex-col gap-0 border-b-2 border-black lg:flex-row lg:items-end lg:justify-between">
        <h2
          id="live-products-heading"
          className="flex items-center gap-3 border-b-2 border-black px-4 py-5 text-4xl font-bold tracking-tighter uppercase sm:gap-4 sm:px-8 sm:py-6 sm:text-5xl lg:border-b-0 lg:text-6xl"
        >
          <span
            aria-hidden
            className="size-3 shrink-0 rounded-full bg-red-600 motion-safe:animate-live-pulse sm:size-3.5"
          />
          {t("heading")}
        </h2>
        <p className="px-4 py-4 text-sm leading-snug text-black/60 sm:px-8 sm:py-6 lg:max-w-md lg:text-right lg:text-base">
          {t("lead")}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-0 md:grid-cols-3">
        {products.map((product, index) => (
          <a
            key={product.id}
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex min-h-[min(52vw,17rem)] flex-col border-b-2 border-black p-6 transition-colors duration-300 hover:bg-black hover:text-white md:min-h-[22rem] md:border-r-2 md:border-b-0 md:p-8 md:last:border-r-0 lg:p-10"
          >
            <span
              aria-hidden
              className="font-display text-7xl leading-none font-bold text-red-600 md:text-8xl"
            >
              {pad(index + 1)}
            </span>

            <span className="mt-6 block size-2.5 bg-red-600 transition-colors group-hover:bg-white" />

            <div className="mt-auto pt-8">
              <p className="text-3xl font-bold tracking-tighter md:text-4xl">
                {t(`${product.id}.name`)}
              </p>
              <p className="mt-2 text-base leading-snug text-black/65 group-hover:text-white/75 md:text-lg">
                {t(`${product.id}.tagline`)}
              </p>
            </div>

            <p className="mt-8 flex items-center justify-between gap-4 border-t border-black/15 pt-4 text-xs tracking-widest uppercase group-hover:border-white/25">
              <span>{t(`${product.id}.host`)}</span>
              <span
                aria-hidden
                className="text-base transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}