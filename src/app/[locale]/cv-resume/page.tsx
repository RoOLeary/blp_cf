import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { PageTransition } from "@/components/page-transition";
import { Resume } from "@/components/resume";
import { pageMetadata } from "@/i18n/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/cv-resume">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({
    locale: locale as Locale,
    href: "/cv-resume",
    page: "hireMe",
  });
}

export default async function CvResumePage({
  params,
}: PageProps<"/[locale]/cv-resume">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  return (
    <PageTransition>
      <main className="min-h-screen bg-white">
        <Nav />
        <Resume />
        <Footer />
      </main>
    </PageTransition>
  );
}