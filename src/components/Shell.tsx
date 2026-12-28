import { ReactNode } from "react";
import { Zap } from "lucide-react";
import aironLogoMark from "../assets/images/airon-logo-mark.png";

export type AppRoute = "watchlist" | "gallery" | "about";

interface ShellProps {
  activeRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  showVerticalAccent?: boolean;
  children: ReactNode;
}

export function Shell({
  activeRoute,
  onNavigate,
  showVerticalAccent = false,
  children,
}: ShellProps) {
  const navItems: { id: AppRoute; label: string }[] = [
    { id: "watchlist", label: "Watchlist" },
    { id: "gallery", label: "Poster Gallery" },
    { id: "about", label: "About Us" },
  ];

  return (
    <>
      {showVerticalAccent && (
        <aside
          aria-hidden="true"
          className="fixed top-gutter-md left-gutter-md hidden xl:flex flex-col items-center pointer-events-none z-10"
        >
          <div
            className="px-gutter-sm py-gutter-md rounded-lg bg-surface-container-low border border-outline-variant text-primary text-title-jp tracking-widest"
            style={{ writingMode: "vertical-rl" }}
          >
            アニメの旅
          </div>
        </aside>
      )}

      <div className="relative z-10 min-h-screen max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-gutter-lg sm:py-gutter-xl flex flex-col gap-gutter-xl">
        {/* Top Navigation & Creator Tag */}
        <nav
          aria-label="Primary navigation"
          className="flex flex-wrap items-center justify-between gap-gutter-md pb-gutter-md border-b border-outline-variant"
        >
          <button
            type="button"
            onClick={() => onNavigate("watchlist")}
            className="inline-flex items-center gap-gutter-sm text-on-surface hover:text-primary transition-colors duration-state-change cursor-pointer focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 rounded-sm whitespace-nowrap shrink-0"
          >
            <img
              src={aironLogoMark}
              alt="AirOn Creative & Tech logo"
              className="h-8 w-auto object-contain shrink-0 drop-shadow-[0_0_8px_rgba(247,81,161,0.4)]"
            />
            <span className="font-title text-title-md">My Anime Journey</span>
          </button>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            {navItems.map((item) => {
              const isActive = activeRoute === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-lg cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-2"
                      : "px-gutter-md py-gutter-xs rounded-full bg-surface-container text-on-surface-variant border border-outline-variant hover:border-primary hover:text-on-surface font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                  }
                >
                  {item.label}
                </button>
              );
            })}

            {activeRoute === "about" ? (
              <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-secondary text-secondary font-label text-label-sm whitespace-nowrap shrink-0">
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>Created by AirOn</span>
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-secondary text-secondary font-label text-label-sm hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-secondary focus-visible:outline-offset-2"
              >
                <Zap className="w-4 h-4" aria-hidden="true" />
                <span>Created by AirOn</span>
              </button>
            )}
          </div>
        </nav>

        {children}

        {/* Cozy Footer */}
        <footer className="mt-auto pt-gutter-lg border-t border-outline-variant flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left">
          <div className="flex flex-col gap-1">
            <p className="font-headline text-headline-lg-mobile sm:text-headline-lg text-primary">
              Anime is not just a hobby... It&apos;s a journey of a lifetime
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              Created by{" "}
              <button
                type="button"
                onClick={() => onNavigate("about")}
                className="text-secondary hover:underline cursor-pointer"
              >
                AirOn · Creative &amp; Tech
              </button>{" "}
              — Custom Design · Digital Products · Creative Tech
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm px-gutter-md py-gutter-sm rounded-lg bg-surface-container border border-outline-variant shrink-0">
            <span
              className="w-5 h-5 rounded-full bg-secondary/20 border border-secondary flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-secondary shadow-[0_0_8px_rgba(255,185,95,0.8)]" />
            </span>
            <div>
              <p className="text-title-jp text-on-surface">がんばって!</p>
              <p className="font-body text-body-sm text-on-surface-variant">
                (Good Luck!)
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
