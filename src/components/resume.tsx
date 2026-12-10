import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { navTransition } from "@/components/page-transition";
import { Link } from "@/i18n/navigation";

type ExperienceEntry = {
  id: string;
  from: string;
  to?: string;
  company: string;
  nested?: ExperienceEntry[];
};

const experience: ExperienceEntry[] = [
  {
    id: "blp",
    from: "2025",
    company: "Busy Little Pixels",
    nested: [{ id: "cogar", from: "2025", company: "Cogar" }],
  },
  {
    id: "findest",
    from: "Nov 2024",
    to: "Jul 2026",
    company: "Findest",
  },
  {
    id: "smallGiants",
    from: "Mar 2024",
    to: "Jul 2024",
    company: "Small Giants",
  },
  { id: "picnic", from: "2022", to: "2024", company: "Picnic Technologies" },
  { id: "tnw", from: "Nov 2017", to: "Oct 2022", company: "The Next Web" },
  {
    id: "trigger",
    from: "Aug 2016",
    to: "Nov 2017",
    company: "Trigger Media",
  },
  {
    id: "softwareDesign",
    from: "Aug 2016",
    to: "Jun 2017",
    company: "Software Design Limited",
  },
  { id: "websummit", from: "2014", to: "2016", company: "Web Summit" },
];

const prehistoryCompanies = ["firstcom", "terminalfour", "rothco"] as const;

export async function getTechSkills() {
  const t = await getTranslations("skills");
  return [
    {
      heading: t("mobile"),
      items: [
        "React Native",
        "Expo / EAS",
        "Expo Router",
        "Reanimated",
        t("items.ota"),
        "Zustand / RTK Query",
        "App Store Connect",
        "Google Play Console",
      ],
    },
    {
      heading: t("web"),
      items: [
        "TypeScript",
        "React / Next.js",
        "React Server Components",
        "Node.js",
        "Tailwind CSS",
        "PHP / Laravel",
        "Python",
      ],
    },
    {
      heading: t("platform"),
      items: [
        "Supabase / Postgres",
        "Cloudflare / Edge",
        "Docker",
        "CI/CD",
        t("items.apis"),
        t("items.observability"),
      ],
    },
    {
      heading: t("ai"),
      items: [
        t("items.llm"),
        t("items.agentic"),
        t("items.context"),
        t("items.toolCalling"),
        t("items.mcp"),
        t("items.rag"),
        t("items.embeddings"),
        t("items.hybridSearch"),
        t("items.permissions"),
        t("items.documents"),
        t("items.evals"),
        t("items.aiCoding"),
      ],
    },
  ];
}

const services = ["engineering", "consultancy", "mobile"];

const sectionHeading =
  "mb-12 uppercase text-5xl xl:text-6xl font-bold tracking-tighter print:mb-6 print:text-3xl";

function ExperienceRole({
  job,
  present,
  t,
  nested = false,
}: {
  job: ExperienceEntry;
  present: string;
  t: Awaited<ReturnType<typeof getTranslations<"hireMe">>>;
  nested?: boolean;
}) {
  const highlights = ["h1", "h2", "h3"] as const;

  return (
    <div className={nested ? "mt-8 border-l-2 border-red-600 pl-6 md:pl-8" : undefined}>
      {nested ? (
        <p className="mb-2 text-sm tracking-widest text-red-600 uppercase">
          {job.from} — {job.to ?? present}
        </p>
      ) : null}
      {nested ? (
        <h4 className="text-xl font-bold">{t(`experience.jobs.${job.id}.role`)}</h4>
      ) : (
        <h3 className="text-2xl font-bold">{t(`experience.jobs.${job.id}.role`)}</h3>
      )}
      <p className="mb-4 text-neutral-400 print:text-neutral-600">{job.company}</p>
      <p className="mb-4 max-w-2xl">{t(`experience.jobs.${job.id}.description`)}</p>
      <ul className="space-y-2">
        {highlights.map((key) => (
          <li key={key} className="flex gap-3">
            <span className="mt-2.5 h-2 w-2 shrink-0 bg-red-600" />
            {t(`experience.jobs.${job.id}.highlights.${key}`)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export async function Resume() {
  const t = await getTranslations("hireMe");
  const tSkills = await getTranslations("skills");
  const tCommon = await getTranslations("common");

  const facts = [
    { label: t("facts.basedIn"), value: t("facts.basedInValue") },
    { label: t("facts.availability"), value: t("facts.availabilityValue") },
    { label: t("facts.engagement"), value: t("facts.engagementValue") },
    { label: t("facts.timezone"), value: "CET (UTC+1)" },
  ];

  const skills = [
    ...(await getTechSkills()),
    {
      heading: tSkills("practice"),
      items: [
        "consultancy",
        "systemDesign",
        "strategy",
        "ux",
        "leadership",
        "fractional",
        "growth",
      ].map((key) => tSkills(`items.${key}`)),
    },
  ];

  return (
    <>
      <section className="container mx-auto px-4 pt-32 pb-20 md:px-8 print:pt-0 print:pb-8">
        <div className="grid grid-cols-12 gap-y-8 md:gap-x-8">
          <div className="@container col-span-12 md:col-span-8">
            <h1 className="mb-8 text-[clamp(4rem,19cqw,8rem)] leading-none font-bold tracking-tighter uppercase print:mb-6 print:text-6xl">
              {t("titleLine1")}
              <br />
              {t("titleLine2")}
            </h1>
            <div className="mb-8 flex flex-wrap gap-4 print:hidden">
              <Link
                href="/#contact"
                transitionTypes={navTransition("/#contact")}
                className="bg-red-600 px-8 py-3 text-sm tracking-widest text-white uppercase transition-colors hover:bg-black"
              >
                {tCommon("getInTouch")}
              </Link>
              <a
                href="/ROLeary2026_CV.pdf"
                download
                className="border-2 border-black px-8 py-3 text-sm tracking-widest uppercase transition-colors hover:bg-black hover:text-white"
              >
                {tCommon("downloadPdf")}
              </a>
            </div>
          </div>
          <div className="col-span-12 md:col-span-4 md:self-end">
            <div className="shiney-wrapper mb-6 print:hidden">
              <div className="shimmer relative aspect-[4/3] w-full overflow-hidden rounded-[0_15%] bg-neutral-100 sm:aspect-[16/9] md:aspect-[4/3]">
                <Image
                  src="/me.jpg"
                  alt={t("photoAlt")}
                  fill
                  preload
                  sizes="(min-width: 48rem) 33vw, 100vw"
                  className="object-cover object-[60%_30%]"
                />
              </div>
            </div>
            <dl className="space-y-4 border-t-2 border-black pt-6">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex flex-wrap justify-between gap-x-4"
                >
                  <dt className="text-sm tracking-widest uppercase">
                    {fact.label}
                  </dt>
                  <dd className="ml-auto text-right">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section
        id="intro"
        className="container mx-auto px-4 pb-20 md:px-8 print:pb-8 break-inside-avoid"
      >
        <div className="grid grid-cols-12 gap-y-8 border-t-2 border-black pt-12 md:gap-x-8 print:pt-6">
          <div className="col-span-12 space-y-6 md:col-span-8">
            <p className="text-2xl leading-snug print:text-lg">
              {t("intro.p1")}
            </p>
            <p className="text-lg">{t("intro.p2")}</p>
          </div>
          <div className="col-span-12 space-y-4 md:col-span-4 md:self-end">
            <p>{t("intro.origin")}</p>
            <div>
              <p className="text-sm tracking-widest uppercase">
                {t("intro.languagesLabel")}
              </p>
              <p>{t("intro.languagesFluent")}</p>
              <p>{t("intro.languagesBasic")}</p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="bg-black px-4 py-20 text-white md:px-8 print:bg-white print:py-8 print:text-black"
      >
        <div className="container mx-auto">
          <h2 className={sectionHeading}>{t("experience.heading")}</h2>
          <ol className="space-y-12 print:space-y-6">
            {experience.map((job) => (
              <li
                key={job.id}
                className="grid grid-cols-12 gap-4 border-t border-white/30 pt-8 break-inside-avoid print:border-black/30 print:pt-4"
              >
                <p className="col-span-12 text-sm tracking-widest text-red-600 uppercase md:col-span-3">
                  {job.from} — {job.to ?? t("experience.present")}
                </p>
                <div className="col-span-12 md:col-span-9">
                  <ExperienceRole
                    job={job}
                    present={t("experience.present")}
                    t={t}
                  />
                  {job.nested?.map((nestedJob) => (
                    <ExperienceRole
                      key={nestedJob.id}
                      job={nestedJob}
                      present={t("experience.present")}
                      t={t}
                      nested
                    />
                  ))}
                </div>
              </li>
            ))}
            <li className="grid grid-cols-12 gap-4 border-t border-white/30 pt-8 break-inside-avoid print:border-black/30 print:pt-4">
              <p className="col-span-12 text-sm tracking-widest text-red-600/80 uppercase md:col-span-3">
                {t("experience.prehistory.period")}
              </p>
              <div className="col-span-12 md:col-span-9">
                <h3 className="text-xl font-bold text-white/90 print:text-black">
                  {t("experience.prehistory.title")}
                </h3>
                <p className="mb-4 text-neutral-400 print:text-neutral-600">
                  {t("experience.prehistory.role")}
                </p>
                <ul className="mb-4 space-y-4 text-neutral-300 print:text-neutral-700">
                  {prehistoryCompanies.map((id) => (
                    <li key={id}>
                      <p className="mb-1 text-sm tracking-widest text-red-600/80 uppercase">
                        {t(`experience.prehistory.companies.${id}.period`)}
                      </p>
                      <p>
                        <span className="font-bold text-white/90 print:text-black">
                          {t(`experience.prehistory.companies.${id}.name`)}
                        </span>
                        <span className="text-neutral-400 print:text-neutral-600">
                          {" "}
                          — {t(`experience.prehistory.companies.${id}.detail`)}
                        </span>
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="max-w-2xl text-sm text-neutral-500 print:text-neutral-600">
                  {t("experience.prehistory.note")}
                </p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section
        id="skills"
        className="px-4 py-20 md:px-8 print:py-8 break-inside-avoid"
      >
        <div className="container mx-auto">
          <h2 className={sectionHeading}>{t("skillsHeading")}</h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 print:grid-cols-3 print:gap-y-6">
            {skills.map((group) => {
              const wide = group.items.length > 10;
              return (
                <div
                  key={group.heading}
                  className={wide ? "sm:order-last sm:col-span-2 print:col-span-2" : undefined}
                >
                  <h3 className="mb-4 border-b-2 border-black pb-2 text-sm tracking-widest uppercase">
                    {group.heading}
                  </h3>
                  <ul
                    className={`tick-list ${wide ? "gap-x-8 sm:columns-2 print:columns-2" : ""}`}
                  >
                    {group.items.map((item) => (
                      <li key={item} className="mb-2 break-inside-avoid">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="services"
        className="bg-neutral-100 px-4 py-20 md:px-8 print:bg-white print:py-8 break-inside-avoid"
      >
        <div className="container mx-auto">
          <h2 className={sectionHeading}>{t("services.heading")}</h2>
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 [scrollbar-width:none] md:-mx-8 md:scroll-px-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-8 lg:overflow-visible lg:px-0 print:mx-0 print:grid print:grid-cols-1 print:gap-8 print:overflow-visible print:px-0 [&::-webkit-scrollbar]:hidden">
            {services.map((service, i) => (
              <div
                key={service}
                className="w-[85%] shrink-0 snap-start bg-white p-8 sm:w-[60%] md:w-[45%] lg:w-auto print:w-auto print:p-0"
              >
                <span className="mb-6 block text-6xl font-bold text-red-600 print:mb-2 print:text-2xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-2 text-xl font-bold">
                  {t(`services.${service}.title`)}
                </h3>
                <p className="text-neutral-600">
                  {t(`services.${service}.description`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-red-600 px-4 py-20 text-white md:px-8 print:hidden">
        <div className="container mx-auto flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <h2 className="text-[clamp(2.25rem,11vw,3rem)] font-bold tracking-tighter uppercase sm:text-6xl">
            {t("cta.line1")}
            <br />
            {t("cta.line2")}
          </h2>
          <Link
            href="/#contact"
            transitionTypes={navTransition("/#contact")}
            className="bg-black px-8 py-3 text-sm tracking-widest text-white uppercase transition-colors hover:bg-white hover:text-black"
          >
            {tCommon("getInTouch")}
          </Link>
        </div>
      </section>
    </>
  );
}
