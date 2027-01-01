import { getTranslations } from "next-intl/server";
// import { ChristmasLights, PixelTree, Snow } from "@/components/christmas";
import { LanguageSwitcher } from "@/components/language-switcher";
import { MobileNav } from "@/components/mobile-nav";
import { navTransition } from "@/components/page-transition";
import { Link } from "@/i18n/navigation";

export async function Nav() {
  const t = await getTranslations("nav");
  const links = [
    { href: "/#about", label: t("about") },
    { href: "/#work", label: t("work") },
    { href: "/journal", label: t("blog") },
    { href: "/#contact", label: t("contact") },
    { href: "/cv-resume", label: t("hireMe") },
  ];

  return (
    <nav className="site-nav fixed top-0 left-0 z-50 w-full border-b border-black bg-white [view-transition-name:site-header] print:hidden">
      <div
        aria-hidden
        className="nav-divider pointer-events-none absolute inset-x-0 top-full h-2 bg-red-600 opacity-0"
      />
      {/* <Snow /> */}
      {/* <ChristmasLights /> */}
      <div className="relative container mx-auto flex h-15 items-center justify-between px-4 md:px-8">
        <Link
          href="/"
          transitionTypes={navTransition("/")}
          className="font-display flex origin-left items-center gap-1.5 text-xl font-bold tracking-tighter transition-transform duration-300 ease-out hover:scale-105 focus-visible:scale-105 motion-reduce:transition-none"
        >
          <span>
            busy<span className="text-red-600">little</span>pixels
          </span>
          {/* <PixelTree /> */}
        </Link>
        <div className="flex items-center gap-6 md:gap-8">
          <div className="hidden space-x-8 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                transitionTypes={navTransition(link.href)}
                className="text-sm tracking-widest uppercase transition-colors hover:text-red-600"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <LanguageSwitcher />
          <MobileNav links={links} />
        </div>
      </div>
    </nav>
  );
}
