import type { Metadata } from "next";
import type { Locale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { CaseStudiesGate } from "@/components/case-studies-gate";
import { LiveProductsPanel } from "@/components/live-products-panel";
import { Nav } from "@/components/nav";
import { PageTransition } from "@/components/page-transition";
import { Work } from "@/components/work";
import { socials } from "@/components/socials";
import {
  localizedUrl,
  pageMetadata,
  SITE_NAME,
  SITE_URL,
} from "@/i18n/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return pageMetadata({ locale: locale as Locale, href: "/", page: "home" });
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);

  const pageUrl = localizedUrl(locale as Locale, "/");
  const personId = `${SITE_URL}/#person`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Rónán Ó Laoire",
        alternateName: "Ronan O'Leary",
        jobTitle: "Product Engineer",
        url: pageUrl,
        image: `${SITE_URL}/me.jpg`,
        email: "ronan@busylittlepixels.com",
        telephone: "+31618066136",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Amsterdam",
          addressCountry: "NL",
        },
        knowsLanguage: ["ga", "en"],
        sameAs: socials.map((social) => social.href),
        worksFor: {
          "@type": "Organization",
          name: SITE_NAME,
          url: SITE_URL,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: pageUrl,
        author: { "@id": personId },
      },
    ],
  };

  return (
    <PageTransition>
      <main className="min-h-screen bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <Nav />
        <Hero />
        <About />
        <Work />
        <LiveProductsPanel />
        <Suspense>
          <CaseStudiesGate />
        </Suspense>
        <Contact />
        <Footer />
      </main>
    </PageTransition>
  );
}
