import { getTranslations } from "next-intl/server";
import {
  LiveProductsGrid,
  type LiveProductCard,
} from "@/components/live-products-grid";
import type { Project } from "@/components/work";

const PLE_WALKTHROUGH = "/case-studies/ple/app-walkthrough.mp4";
const PLE_POSTER = "/case-studies/ple/app-poster.jpg";

const products = [
  {
    id: "cogar",
    href: "https://cogar.ie",
    image: "/CogarIMG_6935.PNG",
  },
  {
    id: "ple",
    href: "https://ple.busylittlepixels.com/",
    image: PLE_POSTER,
    coverVideo: PLE_WALKTHROUGH,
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

export async function LiveProductsPanel() {
  const t = await getTranslations("liveProducts");

  const cards: LiveProductCard[] = products.map((product) => {
    if (product.id !== "ple") {
      return { ...product };
    }

    const key = (k: string) => `ple.${k}`;
    const project: Project = {
      id: "ple",
      title: t("ple.name"),
      description: t("ple.tagline"),
      role: t(key("role")),
      stack: ["React Native", "Expo / EAS", "TypeScript", "Stripe"],
      summary: Array.from({ length: 5 }, (_, i) => key(`summary.p${i + 1}`))
        .filter((k) => t.has(k))
        .map((k) => t(k)),
      images: [
        {
          src: PLE_WALKTHROUGH,
          kind: "video",
          fit: "contain",
          poster: PLE_POSTER,
          alt: t(key("images.walkthrough")),
        },
      ],
      link: {
        href: product.href,
        label: t.has(key("sheetLinkLabel"))
          ? t(key("sheetLinkLabel"))
          : t("ple.linkLabel"),
      },
    };

    return { ...product, project };
  });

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
        <LiveProductsGrid products={cards} />
      </div>
    </section>
  );
}
