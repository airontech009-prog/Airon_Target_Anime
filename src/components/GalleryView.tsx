import { useEffect, useMemo, useState } from "react";
import {
  Images,
  Search,
  Map as MapIcon,
  LayoutGrid,
  X,
  Star,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  ImageOff,
  Plus,
} from "lucide-react";
import {
  AnimeItem,
  GALLERY_GENRES,
  GalleryGenre,
} from "../data/anime";
import { PosterImage } from "./PosterImage";
import { JourneyMapGrid } from "./JourneyMapGrid";

interface GalleryViewProps {
  animeList: AnimeItem[];
  onOpenInWatchlist: (animeId: number) => void;
  onOpenAddModal: () => void;
}

export function GalleryView({
  animeList,
  onOpenInWatchlist,
  onOpenAddModal,
}: GalleryViewProps) {
  const [activeGenre, setActiveGenre] = useState<GalleryGenre>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showMap, setShowMap] = useState(false);
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return animeList.filter((p) => {
      const matchesGenre =
        activeGenre === "all" || p.galleryGenres.includes(activeGenre);
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.studio.toLowerCase().includes(q) ||
        p.galleryGenres.some((g) => g.toLowerCase().includes(q));
      return matchesGenre && matchesSearch;
    });
  }, [animeList, activeGenre, searchQuery]);

  const activePoster =
    activeModalIndex !== null ? animeList[activeModalIndex] : null;

  useEffect(() => {
    if (activeModalIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveModalIndex(null);
      } else if (e.key === "ArrowLeft" && animeList.length > 0) {
        setActiveModalIndex((idx) =>
          idx === null ? null : (idx - 1 + animeList.length) % animeList.length
        );
      } else if (e.key === "ArrowRight" && animeList.length > 0) {
        setActiveModalIndex((idx) =>
          idx === null ? null : (idx + 1) % animeList.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModalIndex, animeList.length]);

  function openLightbox(id: number) {
    const idx = animeList.findIndex((p) => p.id === id);
    if (idx !== -1) setActiveModalIndex(idx);
  }

  return (
    <>
      {/* Header */}
      <header className="text-center flex flex-col items-center gap-gutter-sm">
        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant text-primary">
          <Images className="w-4 h-4" aria-hidden="true" />
          <span className="font-label text-label-sm">
            {animeList.length} Curated Posters · Visual Archive
          </span>
        </div>

        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary sakura-glow text-balance">
          Anime Poster Gallery
        </h1>

        <p className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface-variant">
          Every Target Series Poster in One Collection
        </p>
      </header>

      {/* Filter & Search Controls */}
      <section
        aria-label="Gallery controls"
        className="bg-surface-container rounded-xl p-gutter-md sm:p-gutter-lg border border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md"
      >
        <div
          className="flex flex-wrap items-center gap-gutter-sm"
          role="tablist"
          aria-label="Filter posters by genre"
        >
          {GALLERY_GENRES.map((genre) => {
            const active = activeGenre === genre;
            const label =
              genre === "all" ? `All (${animeList.length})` : genre;
            return (
              <button
                key={genre}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveGenre(genre)}
                className={
                  active
                    ? "px-gutter-md py-gutter-xs rounded-full font-label text-label-lg bg-primary-container text-on-primary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
                    : "px-gutter-md py-gutter-xs rounded-full font-label text-label-lg bg-surface-container-high text-on-surface-variant border border-outline-variant hover:border-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
                }
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm">
          <div className="relative">
            <Search
              className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search poster or studio..."
              aria-label="Search poster or studio"
              className="pl-9 pr-gutter-md py-gutter-xs rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none w-52 sm:w-60"
            />
          </div>

          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Target</span>
          </button>

          <button
            type="button"
            onClick={() => setShowMap((v) => !v)}
            aria-expanded={showMap}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            <MapIcon className="w-4 h-4" aria-hidden="true" />
            <span>Full Poster Map</span>
          </button>
        </div>
      </section>

      {/* Collapsible Full 2x7 Journey Map Banner */}
      {showMap && (
        <section className="bg-surface-container rounded-xl p-gutter-md sm:p-gutter-lg border border-secondary flex flex-col gap-gutter-md">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <LayoutGrid
                className="w-5 h-5 text-secondary"
                aria-hidden="true"
              />
              <h2 className="font-title text-title-md text-on-surface">
                Complete Anime Journey Poster Map
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setShowMap(false)}
              className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface font-label text-label-sm cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>Hide Map</span>
            </button>
          </div>
          <JourneyMapGrid animeList={animeList} onSelectAnime={openLightbox} />
        </section>
      )}

      {/* Poster Gallery Grid */}
      <main className="flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Showing {filtered.length} of {animeList.length} posters
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {filtered.length === 0 ? (
            <div className="col-span-full bg-surface-container rounded-xl p-gutter-xl border border-outline-variant text-center flex flex-col items-center gap-gutter-sm">
              <ImageOff className="w-10 h-10 text-primary" aria-hidden="true" />
              <p className="font-title text-title-md text-on-surface">
                No posters match your filter
              </p>
              <p className="font-body text-body-sm text-on-surface-variant">
                Try clearing your search or selecting All ({animeList.length}).
              </p>
            </div>
          ) : (
            filtered.map((item) => (
              <article
                key={item.id}
                className="group bg-surface-container rounded-xl border border-outline-variant hover:border-primary overflow-hidden flex flex-col h-full transition-colors duration-card-lift"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(item.id)}
                  aria-label={`Open ${item.title} poster lightbox`}
                  className="relative aspect-[3/4] bg-surface-container-lowest overflow-hidden w-full text-left cursor-pointer block"
                >
                  <PosterImage
                    src={item.poster}
                    alt={`${item.title} official anime poster`}
                    fallbackTitle={item.title}
                    fallbackJp={item.jp}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-card-lift"
                  />
                  <div className="poster-scrim absolute inset-0 flex flex-col justify-between p-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-xs">
                      <span className="px-gutter-sm py-0.5 rounded-full bg-surface-container-high/90 border border-outline-variant text-on-surface font-label text-label-sm tabular-nums">
                        #
                        {String(
                          animeList.findIndex((a) => a.id === item.id) + 1
                        ).padStart(2, "0")}
                      </span>
                      <span className="inline-flex items-center gap-1 px-gutter-sm py-0.5 rounded-full bg-surface-container-high/90 border border-secondary text-secondary font-label text-label-sm tabular-nums">
                        <Star
                          className="w-3.5 h-3.5 fill-current"
                          aria-hidden="true"
                        />
                        <span>{item.rating}</span>
                      </span>
                    </div>

                    <div className="flex flex-col gap-1">
                      <p className="text-title-jp text-primary">{item.jp}</p>
                      <h2 className="font-title text-title-md text-on-surface">
                        {item.title}
                      </h2>
                      <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                        {item.studio} · {item.year}
                      </p>
                    </div>
                  </div>
                </button>

                <div className="p-gutter-md flex items-center justify-between gap-gutter-sm bg-surface-container mt-auto">
                  <div className="flex flex-wrap gap-1">
                    {item.galleryGenres.map((g) => (
                      <span
                        key={g}
                        className="px-gutter-sm py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label text-label-sm"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => openLightbox(item.id)}
                    className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-sm transition-colors duration-state-change shrink-0 cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    <span>View</span>
                  </button>
                </div>
              </article>
            ))
          )}
        </div>
      </main>

      {/* Poster Lightbox Modal */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePoster.title} poster preview`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveModalIndex(null);
          }}
          className="fixed inset-0 z-50 bg-background/80 flex items-center justify-center p-gutter-md"
        >
          <div className="bg-surface-container rounded-xl border border-primary max-w-4xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[92vh] overflow-y-auto">
            <div className="md:col-span-6 bg-surface-container-lowest flex items-center justify-center p-gutter-md">
              <PosterImage
                src={activePoster.poster}
                alt={`${activePoster.title} poster`}
                fallbackTitle={activePoster.title}
                fallbackJp={activePoster.jp}
                className="w-full max-h-[540px] object-contain rounded-lg"
                loading="eager"
              />
            </div>
            <div className="md:col-span-6 p-gutter-lg flex flex-col justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <p className="text-title-jp text-primary">
                      {activePoster.jp}
                    </p>
                    <h2 className="font-title text-headline-md text-on-surface">
                      {activePoster.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    aria-label="Close poster preview"
                    onClick={() => setActiveModalIndex(null)}
                    className="p-gutter-xs rounded-full bg-surface-container-high text-on-surface-variant hover:text-on-surface cursor-pointer"
                  >
                    <X className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-gutter-xs">
                  {[
                    activePoster.studio,
                    activePoster.year,
                    activePoster.episodes,
                    `★ ${activePoster.rating}`,
                    ...activePoster.galleryGenres,
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-gutter-sm py-0.5 rounded-full bg-surface-container-high border border-outline-variant text-on-surface-variant font-label text-label-sm tabular-nums"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <p className="font-body text-body-md text-secondary italic pt-gutter-xs">
                  &ldquo;{activePoster.highlight}&rdquo;
                </p>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  {activePoster.synopsis}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant">
                <div className="flex items-center gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModalIndex(
                        (activeModalIndex! - 1 + animeList.length) %
                          animeList.length
                      )
                    }
                    className="inline-flex items-center gap-1 px-gutter-md py-gutter-xs rounded-DEFAULT bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary font-label text-label-lg cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveModalIndex(
                        (activeModalIndex! + 1) % animeList.length
                      )
                    }
                    className="inline-flex items-center gap-1 px-gutter-md py-gutter-xs rounded-DEFAULT bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary font-label text-label-lg cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const id = activePoster.id;
                    setActiveModalIndex(null);
                    onOpenInWatchlist(id);
                  }}
                  className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                >
                  <ListChecks className="w-4 h-4" aria-hidden="true" />
                  <span>Open in Watchlist</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
