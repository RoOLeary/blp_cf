import { getTranslations } from "next-intl/server";
import { CaseStudiesGrid } from "@/components/case-studies-grid";
import type { Project } from "@/components/work";

const caseStudyData: {
  id: string;
  year?: string;
  stack: string[];
  technologies?: string[];
  cover: string;
  coverVideo?: string;
  href?: string;
  images: {
    key: string;
    src?: string;
    fit?: "contain";
    kind?: "image" | "video";
    poster?: string;
  }[];
  showcases?: {
    id: string;
    images: {
      key: string;
      src?: string;
      fit?: "contain";
      kind?: "image" | "video";
      poster?: string;
    }[];
  }[];
}[] = [
  {
    id: "raidioNaLife",
    year: "2025 — 2026",
    cover: "/case-studies/raidio-na-life/app-poster.jpg",
    coverVideo: "/case-studies/raidio-na-life/app-walkthrough.mp4",
    href: "https://raidionalife.ie",
    stack: [
      "Laravel",
      "Livewire / Flux",
      "Next.js",
      "Cloudflare",
      "React Native",
      "Expo",
    ],
    technologies: [
      "Laravel CMS",
      "Livewire",
      "Flux UI",
      "Next.js",
      "Cloudflare",
      "React Native",
      "Expo / EAS",
      "App Store",
      "Google Play",
    ],
    images: [],
    showcases: [
      {
        id: "app",
        images: [
          {
            key: "walkthrough",
            src: "/case-studies/raidio-na-life/app-walkthrough.mp4",
            kind: "video",
            fit: "contain",
            poster: "/case-studies/raidio-na-life/app-poster.jpg",
          },
        ],
      },
      {
        id: "cms",
        images: [
          {
            key: "dashboard",
            src: "/case-studies/raidio-na-life/admin-dashboard.png",
            fit: "contain",
          },
          {
            key: "scheduleEditor",
            src: "/case-studies/raidio-na-life/schedule-editor.png",
            fit: "contain",
          },
          {
            key: "adsWeb",
            src: "/case-studies/raidio-na-life/ads-web.png",
            fit: "contain",
          },
          {
            key: "adsMobile",
            src: "/case-studies/raidio-na-life/ads-mobile.png",
            fit: "contain",
          },
        ],
      },
      {
        id: "web",
        images: [
          {
            key: "homepage",
            src: "/case-studies/raidio-na-life/homepage.jpg",
            fit: "contain",
          },
          {
            key: "schedule",
            src: "/case-studies/raidio-na-life/schedule-public.png",
            fit: "contain",
          },
          {
            key: "news",
            src: "/case-studies/raidio-na-life/news.jpg",
            fit: "contain",
          },
        ],
      },
    ],
  },
  {
    id: "ple",
    year: "2025 — 2026",
    cover: "/case-studies/ple/app-poster.jpg",
    coverVideo: "/case-studies/ple/app-walkthrough.mp4",
    stack: ["Laravel", "Livewire / Flux", "React Native", "Expo", "Stripe"],
    technologies: [
      "Laravel CMS",
      "Livewire",
      "Flux UI",
      "React Native",
      "Expo / EAS",
      "Stripe",
      "Ticketing",
      "Reporting",
    ],
    images: [
      {
        key: "walkthrough",
        src: "/case-studies/ple/app-walkthrough.mp4",
        kind: "video",
        fit: "contain",
        poster: "/case-studies/ple/app-poster.jpg",
      },
      {
        key: "overview",
        src: "/case-studies/ple/event-overview.jpg",
        fit: "contain",
      },
      {
        key: "reporting",
        src: "/case-studies/ple/reporting.png",
        fit: "contain",
      },
      { key: "orders", src: "/case-studies/ple/orders.png", fit: "contain" },
      { key: "speaker", src: "/case-studies/ple/speaker.png", fit: "contain" },
    ],
  },
  {
    id: "cogarCms",
    year: "2025 — 2026",
    cover: "/case-studies/cogar/crossword-editor.png",
    href: "https://cogar.ie",
    stack: ["Laravel", "Livewire / Flux", "React Native", "Expo"],
    technologies: [
      "Laravel CMS",
      "Livewire",
      "Flux UI",
      "React Native",
      "Expo / EAS",
      "App Store",
      "Google Play",
    ],
    images: [
      {
        key: "dashboard",
        src: "/case-studies/cogar/cms-dashboard.png",
        fit: "contain",
      },
      {
        key: "schedule",
        src: "/case-studies/cogar/cms-schedule.png",
        fit: "contain",
      },
      {
        key: "adsWeb",
        src: "/case-studies/cogar/cms-ads-web.png",
        fit: "contain",
      },
      {
        key: "adsMobile",
        src: "/case-studies/cogar/cms-ads-mobile.png",
        fit: "contain",
      },
      {
        key: "list",
        src: "/case-studies/cogar/crossword-list.png",
        fit: "contain",
      },
      {
        key: "editor",
        src: "/case-studies/cogar/crossword-editor.png",
        fit: "contain",
      },
      {
        key: "settings",
        src: "/case-studies/cogar/settings.png",
        fit: "contain",
      },
    ],
  },
];

export async function CaseStudies() {
  const t = await getTranslations("caseStudies");
  const projects: Project[] = caseStudyData.map((p) => {
    const key = (k: string) => `projects.${p.id}.${k}`;
    return {
      id: p.id,
      title: t(key("title")),
      description: t(key("description")),
      year: p.year,
      role: t(key("role")),
      stack: p.stack,
      technologies: p.technologies,
      cover: p.cover,
      coverVideo: p.coverVideo,
      summary: Array.from({ length: 10 }, (_, i) => key(`summary.p${i + 1}`))
        .filter((k) => t.has(k))
        .map((k) => t(k)),
      images: p.images.map((image) => ({
        src: image.src,
        fit: image.fit,
        kind: image.kind,
        poster: image.poster,
        alt: t(key(`images.${image.key}`)),
      })),
      showcases: p.showcases?.map((showcase) => {
        const showcaseKey = (k: string) => key(`showcases.${showcase.id}.${k}`);
        return {
          name: t(showcaseKey("name")),
          tagline: t(showcaseKey("tagline")),
          blurb: t.has(showcaseKey("blurb"))
            ? t(showcaseKey("blurb"))
            : undefined,
          images: showcase.images.map((image) => ({
            src: image.src,
            fit: image.fit,
            kind: image.kind,
            poster: image.poster,
            alt: t(showcaseKey(`images.${image.key}`)),
          })),
        };
      }),
      link: p.href ? { href: p.href, label: t(key("linkLabel")) } : undefined,
    };
  });

  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-heading"
      data-nav-edge="red"
      className="border-t-8 border-red-600 bg-black px-4 py-20 text-white md:px-8"
    >
      <div className="container mx-auto">
        <h2
          id="case-studies-heading"
          className="mb-12 text-6xl font-bold tracking-tighter uppercase"
        >
          {t("heading")}
        </h2>
        <CaseStudiesGrid projects={projects} />
      </div>
    </section>
  );
}
