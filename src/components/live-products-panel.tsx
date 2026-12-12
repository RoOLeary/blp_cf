import Image from "next/image";
import { getTranslations } from "next-intl/server";

const products = [
  {
    id: "cogar",
    href: "https://cogar.ie",
    image: "/CogarIMG_6935.PNG",
  },
  {
    id: "comhdhail",
    href: "https://xn--comhdhil-eza.busylittlepixels.com/",
    image: "/comhdhail/home.png",
  },
  {
    id: "cisean",
    href: "https://xn--cisen-0qa.busylittlepixels.com/",
    image: "/cisean/01-home.png",
  },
  {
    id: "scopestudio",
    href: "https://scopestudio.busylittlepixels.com/",
    image: "/scope-studio/overview.png",
  },
] as const;

const pad = (n: number) => String(n).padStart(2, "0");

export async function LiveProductsPanel() {
  const t = await getTranslations("liveProducts");

  return (
    <section
      aria-labelledby="live-products-heading"
      data-nav-edge="red"
      className="border-t-8 border-red-600 bg-black px-4 py-20 text-white md:px-8"
    >
      <div className="container mx-auto">
        <h2
          id="live-products-heading"
          className="mb-12 flex items-center gap-3 text-6xl font-bold tracking-tighter uppercase sm:gap-4"
        >
          <span
            aria-hidden
            className="size-3 shrink-0 rounded-full bg-red-600 motion-safe:animate-live-pulse sm:size-3.5"
          />
          {t("heading")}
        </h2>

        <ul
          aria-label={t("ariaLabel")}
          className="live-products-track -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 py-2 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-2 lg:gap-y-8 lg:overflow-visible lg:px-0 lg:py-0 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden"
        >
          {products.map((product, index) => (
            <li
              key={product.id}
              className="w-[80%] shrink-0 snap-start sm:w-[45%] md:w-[42%] lg:w-auto"
            >
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                className="live-product-card group block w-full focus-visible:outline-none"
              >
                <div className="live-product-art shimmer relative mb-4 flex aspect-square items-center justify-center overflow-hidden bg-neutral-100 group-hover:bg-red-600 group-focus-visible:bg-red-600">
                  <Image
                    src={product.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 45vw, 80vw"
                    className="z-0 object-contain py-[6%] drop-shadow-xl transition-opacity duration-300 ease-in-out group-hover:opacity-25 group-focus-visible:opacity-25"
                  />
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
                    {t(`${product.id}.linkLabel`)}{" "}
                    <span aria-hidden>↗</span>
                  </span>
                </div>

                <h3 className="mb-2 text-xl font-bold transition-colors duration-300 ease-in-out group-hover:text-red-600 group-focus-visible:text-red-600">
                  {t(`${product.id}.name`)}
                </h3>
                <p className="text-neutral-400">{t(`${product.id}.tagline`)}</p>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}