import { getTranslations } from "next-intl/server";
import { WorkGrid } from "@/components/work-grid";

export type ProjectImage = {
  src?: string;
  alt: string;
  fit?: "contain";
  kind?: "image" | "video";
  poster?: string;
};

export type ProjectShowcase = {
  name: string;
  tagline: string;
  blurb?: string;
  images: ProjectImage[];
};

export type Project = {
  id: string;
  title: string;
  description: string;
  year?: string;
  role: string;
  stack: string[];
  technologies?: string[];
  summary: string[];
  images: ProjectImage[];
  cover?: string;
  coverVideo?: string;
  link?: { href: string; label: string };
  showcase?: { name: string; tagline: string };
  showcases?: ProjectShowcase[];
  journalCta?: string;
  journalPost?: string;
};

const projectData: {
  id: string;
  year?: string;
  stack: string[];
  technologies?: string[];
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
  href?: string;
  journalPost?: string;
}[] = [
  {
    id: "engineering",
    stack: [
      "React Native",
      "Expo / EAS",
      "TypeScript",
      "Next.js",
      "Supabase",
      "agentic",
    ],
    images: [],
    showcases: [
      {
        id: "ple",
        images: [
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
          {
            key: "orders",
            src: "/case-studies/ple/orders.png",
            fit: "contain",
          },
          {
            key: "speaker",
            src: "/case-studies/ple/speaker.png",
            fit: "contain",
          },
        ],
      },
      {
        id: "scopestudio",
        images: [
          {
            key: "overview",
            src: "/scope-studio/overview.png",
            fit: "contain",
          },
          {
            key: "situation",
            src: "/scope-studio/situation.png",
            fit: "contain",
          },
          {
            key: "orchestration",
            src: "/scope-studio/orchestration.png",
            fit: "contain",
          },
        ],
      },
    ],
  },
  {
    id: "consultancy",
    stack: ["architecture", "performance", "ci", "security", "roadmap"],
    technologies: [
      "React Native",
      "Expo / EAS",
      "React / Next.js",
      "TypeScript",
      "Node.js",
      "PHP / Laravel",
      "Python",
      "Supabase / Postgres",
      "Cloudflare",
      "Docker",
      "App Store",
      "Google Play",
    ],
    images: [{ key: "whiteboard", src: "/whiteboard.jpg" }],
  },
  {
    id: "cogar",
    year: "2025/26",
    stack: ["React Native", "Expo / EAS", "TypeScript", "Supabase", "OTA updates"],
    technologies: [
      "React Native",
      "Expo Router",
      "EAS Build & Submit",
      "TypeScript",
      "Supabase",
      "LLM / agent helpers",
    ],
    href: "https://cogar.ie",
    journalPost: "comhdhail-agus-cisean",
    images: [],
    showcases: [
      {
        id: "cogar",
        images: [
          { key: "logo", src: "/cogar-logo.png" },
          { key: "feed", src: "/CogarIMG_6935.PNG", fit: "contain" },
          { key: "profile", src: "/CogarIMG_6937.PNG", fit: "contain" },
          { key: "compose", src: "/CogarIMG-8.PNG", fit: "contain" },
          { key: "onboarding", src: "/CogarIMG-1-1-1.PNG", fit: "contain" },
        ],
      },
      {
        id: "ple",
        images: [
          {
            key: "walkthrough",
            src: "/case-studies/ple/app-walkthrough.mp4",
            kind: "video",
            fit: "contain",
            poster: "/case-studies/ple/app-poster.jpg",
          },
        ],
      },
      {
        id: "cisean",
        images: [
          { key: "home", src: "/cisean/01-home.png", fit: "contain" },
          { key: "search", src: "/cisean/02-search.png", fit: "contain" },
          { key: "product", src: "/cisean/03-product.png", fit: "contain" },
          { key: "cart", src: "/cisean/04-cart.png", fit: "contain" },
          {
            key: "assistant",
            src: "/cisean/05-assistant.png",
            fit: "contain",
          },
          { key: "profile", src: "/cisean/06-profile.png", fit: "contain" },
        ],
      },
    ],
  },
];

export async function Work() {
  const t = await getTranslations("work");
  const projects: Project[] = projectData.map((p) => {
    const key = (k: string) => `projects.${p.id}.${k}`;
    return {
      id: p.id,
      title: t(key("title")),
      description: t(key("description")),
      year: p.year ?? (t.has(key("year")) ? t(key("year")) : undefined),
      role: t(key("role")),
      stack: p.stack.map((item) =>
        t.has(key(`stack.${item}`)) ? t(key(`stack.${item}`)) : item,
      ),
      technologies: p.technologies,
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
      showcase:
        !p.showcases && t.has(key("showcase.name"))
          ? {
              name: t(key("showcase.name")),
              tagline: t(key("showcase.tagline")),
            }
          : undefined,
      journalCta: t.has(key("journalCta")) ? t(key("journalCta")) : undefined,
      journalPost: p.journalPost,
    };
  });

  return (
    <section
      id="work"
      data-nav-edge="red"
      className="bg-black px-4 py-20 text-white md:px-8"
    >
      <div className="container mx-auto">
        <h2 className="mb-12 text-6xl font-bold tracking-tighter uppercase">
          {t("heading")}
        </h2>
        <WorkGrid projects={projects} />
      </div>
    </section>
  );
}
