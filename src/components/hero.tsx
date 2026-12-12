import { getTranslations } from "next-intl/server";
import { HeroName } from "@/components/hero-name";
import Particles from "@/components/particles";
import { PixelHeart } from "@/components/pixel-heart";
import { navTransition } from "@/components/page-transition";
import { Link } from "@/i18n/navigation";

export async function Hero() {
  const t = await getTranslations("hero");

  return (
    <section
      data-nav-edge="red"
      className="hero-timeline relative overflow-clip border-b-8 border-red-600 bg-black text-white"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <Particles
          particleColors={["#ffffff", "#dc2626"]}
          shape="square"
          particleCount={220}
          particleBaseSize={90}
          speed={0.1}
          opacity={0.6}
          clickBurst={false}
        />
      </div>
      <div className="hero-parallax relative container mx-auto px-4 pt-32 pb-12 md:px-8 md:pt-32 md:pb-16">
        <div className="grid grid-cols-12 gap-y-10 md:gap-x-8">
          <div className="@container col-span-12 md:col-span-7">
            <h1 className="text-[clamp(4rem,36cqw,15rem)] leading-[0.82] font-bold tracking-tighter">
              <span className="block">busy</span>
              <span className="block">
                <span className="text-red-600">little</span>
              </span>
              <span className="block whitespace-nowrap">
                pixels
                <span
                  aria-hidden
                  className="ml-[0.04em] inline-block size-[0.16em] bg-red-600 motion-safe:animate-blink"
                />
              </span>
            </h1>
            <div className="ml-[clamp(0.24rem,2.2cqw,0.9rem)] mt-14 space-y-1">
              <p className="font-sans text-[clamp(0.65rem,2.2cqw,0.875rem)] leading-none font-normal tracking-wide text-white/55">
                {t("eyebrow")}
              </p>
              <HeroName />
            </div>
          </div>

          <div className="col-span-12 flex flex-col justify-between gap-8 md:col-span-5">
            <PixelHeart />

            <div>
              <p className="mb-8 text-xl text-white/85 md:text-2xl">
                {t("tagline")}
              </p>
              <div className="flex w-full gap-4 text-sm tracking-widest uppercase md:w-auto">
                <Link
                  href="/cv-resume"
                  transitionTypes={navTransition("/cv-resume")}
                  className="min-w-0 flex-1 basis-0 border-2 border-red-600 bg-red-600 px-3 py-3 text-center text-white transition-colors hover:border-white hover:bg-white hover:text-black md:flex-none md:basis-auto md:px-6"
                >
                  {t("hireMe")}
                </Link>
                <Link
                  href="/#work"
                  className="min-w-0 flex-1 basis-0 border-2 border-white px-3 py-3 text-center transition-colors hover:border-red-600 hover:text-red-600 md:flex-none md:basis-auto md:px-6"
                >
                  {t("whatIDo")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
