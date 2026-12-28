import {
  BadgeCheck,
  Palette,
  MonitorSmartphone,
  Rocket,
  ArrowLeft,
} from "lucide-react";
import { AIRON_POSTER_IMAGE } from "../data/anime";
import { PosterImage } from "./PosterImage";
import aironLogoThemed from "../assets/images/airon-logo-themed.png";

interface AboutViewProps {
  onBackToWatchlist: () => void;
}

export function AboutView({ onBackToWatchlist }: AboutViewProps) {
  const pillars = [
    {
      title: "Custom Design",
      description:
        "Bespoke visual systems, poster art integration, and atmospheric UI.",
      Icon: Palette,
      colorClass: "text-primary",
    },
    {
      title: "Digital Products",
      description:
        "Interactive trackers, media experiences, and responsive web apps.",
      Icon: MonitorSmartphone,
      colorClass: "text-secondary",
    },
    {
      title: "Creative Tech",
      description:
        "Fluid animations, instant client-side state, and reliable performance.",
      Icon: Rocket,
      colorClass: "text-primary",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <header className="text-center flex flex-col items-center gap-gutter-sm">
        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-secondary text-secondary">
          <BadgeCheck className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-label-sm">
            AirOn · Creative &amp; Tech
          </span>
        </div>

        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary sakura-glow text-balance">
          Design &amp; Tech, Built to Launch
        </h1>

        <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
          My Anime Journey was created by AirOn Creative &amp; Tech—combining
          custom visual craft, interactive web engineering, and a love for
          unforgettable anime storytelling.
        </p>
      </header>

      {/* Company Poster & Studio Story */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Company Poster Showcase */}
        <section className="lg:col-span-7 bg-surface-container rounded-xl p-gutter-md sm:p-gutter-lg border border-outline-variant flex flex-col gap-gutter-md h-full">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <h2 className="font-title text-title-md text-on-surface">
              Official Studio Poster
            </h2>
            <span className="px-gutter-sm py-0.5 rounded-full bg-surface-container-high border border-secondary text-secondary font-label text-label-sm">
              AirOn Creative &amp; Tech
            </span>
          </div>

          <div className="relative rounded-lg overflow-hidden border border-outline-variant bg-surface-container-lowest aspect-video">
            <PosterImage
              src={AIRON_POSTER_IMAGE}
              alt="AirOn Creative & Tech — Design & Tech, Built to Launch company poster"
              fallbackTitle="AirOn Creative & Tech — Design & Tech, Built to Launch"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-background/20 flex flex-col items-center justify-center p-gutter-lg text-center">
              <img
                src={aironLogoThemed}
                alt="AirOn Creative & Tech logo"
                className="h-32 sm:h-44 w-auto object-contain drop-shadow-[0_0_24px_rgba(247,81,161,0.45)]"
              />
              <p className="font-headline text-xl sm:text-2xl text-on-surface mt-3">
                Design &amp; Tech, Built to Launch
              </p>
            </div>
          </div>
        </section>

        {/* Studio Identity & Mission */}
        <section className="lg:col-span-5 bg-surface-container rounded-xl p-gutter-lg border border-primary flex flex-col justify-between gap-gutter-lg h-full">
          <div className="flex flex-col gap-gutter-md">
            <div>
              <p className="font-label text-label-sm uppercase tracking-wider text-secondary">
                The Creator Behind This Site
              </p>
              <h2 className="font-headline text-headline-lg text-primary mt-1">
                AirOn Creative &amp; Tech
              </h2>
            </div>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              We build expressive digital products where thoughtful design meets
              clean, fast technology. From custom-illustrated anime experiences
              to full-scale web applications, every detail is crafted to launch
              with clarity and personality.
            </p>

            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
              {pillars.map(({ title, description, Icon, colorClass }) => (
                <div key={title} className="flex items-start gap-gutter-sm">
                  <Icon
                    className={`w-5 h-5 ${colorClass} mt-0.5 shrink-0`}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-title text-title-md text-on-surface">
                      {title}
                    </h3>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md border-t border-outline-variant">
            <button
              type="button"
              onClick={onBackToWatchlist}
              className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Watchlist</span>
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
