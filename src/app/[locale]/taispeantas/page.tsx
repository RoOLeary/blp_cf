import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { TaispeantasGate } from "@/components/taispeantas-gate";
import { TaispeantasPlayer } from "@/components/taispeantas-player";
import { hasAccess } from "@/lib/taispeantas";

const VIDEO = "/taispeantas/togra-578bd572c6d8291e";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/taispeantas">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "taispeantas" });
  return {
    title: t("title"),
    robots: { index: false, follow: false },
  };
}

export default async function Taispeantas({
  params,
}: PageProps<"/[locale]/taispeantas">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations("taispeantas");
  const unlocked = await hasAccess();

  return (
    <main className="flex min-h-dvh flex-col bg-white">
      <Nav />
      <section className="container mx-auto flex-1 px-4 pt-32 pb-20 md:px-8">
        <div className="mb-16 grid grid-cols-12 gap-y-8 md:gap-x-8">
          <div className="@container col-span-12 md:col-span-8">
            <p className="mb-4 text-sm font-bold tracking-widest text-red-600 uppercase">
              {t("eyebrow")}
            </p>
            <h1 className="text-[clamp(2.5rem,12cqw,6rem)] leading-none font-bold tracking-tighter uppercase">
              {t("title")}
            </h1>
          </div>
          <p className="col-span-12 text-xl md:col-span-4 md:self-end">
            {t("lead")}
          </p>
        </div>

        <div className="border-t border-black pt-8">
          {unlocked ? (
            <figure className="flex flex-col items-start gap-4">
              <figcaption className="flex items-center gap-3 text-sm tracking-widest uppercase">
                <span
                  aria-hidden
                  className="size-2.5 rounded-full bg-red-600 motion-safe:animate-live-pulse"
                />
                {t("prototype")}
              </figcaption>
              <TaispeantasPlayer src={VIDEO} />
            </figure>
          ) : (
            <TaispeantasGate />
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
