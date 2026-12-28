import { useMemo, useState } from "react";
import {
  Search,
  Map as MapIcon,
  RotateCcw,
  Play,
  PlayCircle,
  Trophy,
  Award,
  Star,
  Filter,
  Plus,
  Trash2,
} from "lucide-react";
import { AnimeItem, getRankLabel } from "../data/anime";
import { PosterImage } from "./PosterImage";
import { JourneyMapGrid } from "./JourneyMapGrid";

type WatchFilter = "all" | "todo" | "completed";

interface WatchlistViewProps {
  animeList: AnimeItem[];
  completedIds: Set<number>;
  removedCount: number;
  onToggleCompletion: (id: number) => void;
  onOpenTrailer: (id: number) => void;
  onOpenAddModal: () => void;
  onRemoveAnime: (id: number) => void;
  onRestoreDefaults: () => void;
  onRequestReset: () => void;
}

export function WatchlistView({
  animeList,
  completedIds,
  removedCount,
  onToggleCompletion,
  onOpenTrailer,
  onOpenAddModal,
  onRemoveAnime,
  onRestoreDefaults,
  onRequestReset,
}: WatchlistViewProps) {
  const [filter, setFilter] = useState<WatchFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showMap, setShowMap] = useState(false);

  const count = completedIds.size;
  const total = animeList.length;
  const percent = total > 0 ? Math.round((count / total) * 100) : 0;
  const halfwayTarget = Math.max(1, Math.ceil(total / 2));
  const allCompleted = total > 0 && count === total;

  const displayIndexById = useMemo(() => {
    const map = new Map<number, number>();
    animeList.forEach((item, idx) => map.set(item.id, idx + 1));
    return map;
  }, [animeList]);

  const nextAnime = useMemo(
    () => animeList.find((a) => !completedIds.has(a.id)) ?? null,
    [animeList, completedIds]
  );

  const filteredAnime = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return animeList.filter((anime: AnimeItem) => {
      const done = completedIds.has(anime.id);
      if (filter === "todo" && done) return false;
      if (filter === "completed" && !done) return false;
      if (q) {
        const matchTitle = anime.title.toLowerCase().includes(q);
        const matchGenre = anime.genres.some((g) =>
          g.toLowerCase().includes(q)
        );
        const matchStudio = anime.studio.toLowerCase().includes(q);
        if (!matchTitle && !matchGenre && !matchStudio) return false;
      }
      return true;
    });
  }, [animeList, completedIds, filter, searchQuery]);

  const goals = [
    {
      label: "Complete the List",
      sub: `${count} / ${total} finished`,
      achieved: allCompleted,
      Icon: Award,
    },
    {
      label: "Enjoy Every Story",
      sub:
        total > 0 && count >= halfwayTarget
          ? "Halfway there!"
          : `Watch at least ${halfwayTarget}`,
      achieved: total > 0 && count >= halfwayTarget,
      Icon: Star,
    },
    {
      label: "Ultimate Anime Fan",
      sub: allCompleted
        ? "Legend unlocked!"
        : count >= 1
          ? "Journey underway"
          : "Start your first one",
      achieved: allCompleted,
      Icon: Trophy,
    },
  ];

  const filterTabs: { id: WatchFilter; label: string }[] = [
    { id: "all", label: `All (${total})` },
    { id: "todo", label: "Unwatched" },
    { id: "completed", label: "Completed" },
  ];

  return (
    <>
      {/* Header */}
      <header className="text-center flex flex-col items-center gap-gutter-sm">
        <div className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-xs rounded-full bg-surface-container border border-outline-variant text-primary">
          <span
            className="w-2 h-2 rounded-full bg-primary-container"
            aria-hidden="true"
          />
          <span className="font-label text-label-sm">
            Dream it... Watch it... Complete it...
          </span>
        </div>

        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-primary sakura-glow text-balance">
          My Anime Journey
        </h1>

        <p className="font-headline text-headline-lg-mobile sm:text-headline-lg text-on-surface-variant">
          One by One... Until I&apos;ve Seen Them All
        </p>
      </header>

      {/* Progress Overview & Next-to-Watch Spotlight */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Progress Card */}
        <div className="lg:col-span-7 bg-surface-container rounded-xl p-gutter-lg border border-outline-variant flex flex-col justify-between gap-gutter-md h-full">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div>
              <p className="font-label text-label-sm uppercase tracking-wider text-primary">
                Journey Progress
              </p>
              <h2 className="font-title text-headline-md text-on-surface tabular-nums">
                {count} / {total} Completed
              </h2>
            </div>
            <span className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-secondary text-secondary font-label text-label-lg tabular-nums lantern-glow">
              {percent}%
            </span>
          </div>

          {/* Progress Bar */}
          <div
            className="w-full h-4 bg-surface-container-lowest rounded-full overflow-hidden border border-outline-variant p-0.5"
            role="progressbar"
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Watchlist completion progress"
          >
            <div
              className="progress-fill h-full rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>

          {/* Filter, Search & Journey Map Controls */}
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant">
            <div
              className="flex flex-wrap items-center gap-gutter-sm"
              role="tablist"
              aria-label="Filter anime list"
            >
              {filterTabs.map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={
                      active
                        ? "px-gutter-md py-gutter-xs rounded-full font-label text-label-lg bg-primary-container text-on-primary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
                        : "px-gutter-md py-gutter-xs rounded-full font-label text-label-lg bg-surface-container-high text-on-surface-variant border border-outline-variant hover:border-primary transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-outline absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search title or genre..."
                  aria-label="Search target anime"
                  className="pl-8 pr-gutter-md py-gutter-xs rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none w-44 sm:w-48"
                />
              </div>

              <button
                type="button"
                onClick={onOpenAddModal}
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Target</span>
              </button>

              <button
                type="button"
                onClick={() => setShowMap((v) => !v)}
                aria-expanded={showMap}
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface-container-high hover:border-primary border border-outline-variant text-on-surface font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
              >
                <MapIcon className="w-4 h-4" aria-hidden="true" />
                <span>Journey Map</span>
              </button>

              <button
                type="button"
                onClick={onRequestReset}
                disabled={count === 0}
                className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface-container-high hover:border-error border border-outline-variant text-error disabled:opacity-45 disabled:cursor-not-allowed font-label text-label-sm transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Next to Watch Card */}
        <div className="lg:col-span-5 bg-surface-container rounded-xl p-gutter-lg border border-secondary flex flex-col justify-between gap-gutter-md h-full">
          {nextAnime ? (
            <>
              <div className="flex items-start justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <p className="font-label text-label-sm uppercase tracking-wider text-secondary flex items-center gap-1.5">
                    <span
                      className="w-2 h-2 rounded-full bg-secondary shrink-0"
                      aria-hidden="true"
                    />
                    <span>
                      Next to Watch (#{displayIndexById.get(nextAnime.id) ?? 1})
                    </span>
                  </p>
                  <h3 className="font-title text-headline-md text-secondary lantern-glow">
                    {nextAnime.title}
                  </h3>
                  <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {nextAnime.studio} · {nextAnime.episodes} ·{" "}
                    {nextAnime.rating} ★
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {nextAnime.genres.map((g) => (
                      <span
                        key={g}
                        className="px-gutter-sm py-0.5 rounded-full font-label text-label-sm bg-surface-container-high text-primary border border-outline-variant"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenTrailer(nextAnime.id)}
                  aria-label={`Open details for ${nextAnime.title}`}
                  className="w-20 aspect-[3/4] rounded-lg overflow-hidden border border-primary shrink-0 cursor-pointer hover:opacity-90 transition-opacity"
                >
                  <PosterImage
                    src={nextAnime.poster}
                    alt={`${nextAnime.title} poster`}
                    fallbackTitle={nextAnime.title}
                    fallbackJp={nextAnime.jp}
                    loading="eager"
                  />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => onOpenTrailer(nextAnime.id)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-gutter-md py-gutter-sm rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                  <span>Watch Trailer</span>
                </button>
                <button
                  type="button"
                  onClick={() => onToggleCompletion(nextAnime.id)}
                  className="px-gutter-md py-gutter-sm rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline-variant hover:border-secondary font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                >
                  Mark Done
                </button>
              </div>
            </>
          ) : total === 0 ? (
            <div className="text-center flex flex-col items-center justify-center gap-gutter-sm py-gutter-sm h-full">
              <Plus className="w-10 h-10 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-headline-lg text-primary">
                Your List is Empty
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Search the web to add your favorite anime targets.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-gutter-sm mt-1">
                <button
                  type="button"
                  onClick={onOpenAddModal}
                  className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Target</span>
                </button>
                {removedCount > 0 && (
                  <button
                    type="button"
                    onClick={onRestoreDefaults}
                    className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary font-label text-label-lg cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    <span>Restore Defaults</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center flex flex-col items-center justify-center gap-gutter-sm py-gutter-sm h-full">
              <Trophy className="w-10 h-10 text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-headline-lg text-secondary lantern-glow">
                All {total} Completed!
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                You are officially the Ultimate Anime Fan! Ready for more?
              </p>
              <button
                type="button"
                onClick={onOpenAddModal}
                className="mt-1 inline-flex items-center gap-1.5 px-gutter-lg py-gutter-xs rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add More Targets</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Collapsible Full Journey Map Overview */}
      {showMap && (
        <section className="bg-surface-container rounded-xl p-gutter-md sm:p-gutter-lg border border-outline-variant">
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <MapIcon className="w-5 h-5 text-secondary" aria-hidden="true" />
              <h3 className="font-title text-title-md text-on-surface">
                Original Journey Map
              </h3>
              <span className="font-body text-body-sm text-on-surface-variant">
                (All {total} posters integrated into your interactive cards
                below)
              </span>
            </div>
            <button
              type="button"
              onClick={() => setShowMap(false)}
              className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high text-on-surface font-label text-label-sm border border-outline-variant hover:border-primary cursor-pointer whitespace-nowrap"
            >
              Hide Map
            </button>
          </div>
          <JourneyMapGrid
            animeList={animeList}
            completedIds={completedIds}
            onSelectAnime={onOpenTrailer}
          />
        </section>
      )}

      {/* Main Target Anime Poster Grid */}
      <main className="flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-lg text-primary">
            Target Anime Watchlist
          </h2>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {removedCount > 0 && (
              <button
                type="button"
                onClick={onRestoreDefaults}
                className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-surface-container-high border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary font-label text-label-sm transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restore {removedCount} Default</span>
              </button>
            )}
            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
              Showing {filteredAnime.length} of {total} anime
            </span>
          </div>
        </div>

        {filteredAnime.length === 0 ? (
          <div className="text-center py-section bg-surface-container rounded-xl border border-outline-variant flex flex-col items-center gap-gutter-sm px-gutter-md">
            <Filter className="w-9 h-9 text-primary" aria-hidden="true" />
            <p className="font-title text-title-md text-on-surface">
              {total === 0
                ? "No targets in your watchlist yet."
                : "No target anime match this filter."}
            </p>
            <p className="font-body text-body-sm text-on-surface-variant">
              {total === 0
                ? "Search the web to add anime or restore the default 14."
                : `Try clearing your search or switching back to All (${total}).`}
            </p>
            <div className="mt-gutter-xs flex flex-wrap items-center justify-center gap-gutter-sm">
              {(filter !== "all" || searchQuery.trim() !== "") && (
                <button
                  type="button"
                  onClick={() => {
                    setFilter("all");
                    setSearchQuery("");
                  }}
                  className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm hover:border-primary transition-colors cursor-pointer"
                >
                  Clear Filters
                </button>
              )}
              <button
                type="button"
                onClick={onOpenAddModal}
                className="inline-flex items-center gap-1 px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Target from Web</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-gutter-md items-stretch">
            {filteredAnime.map((anime) => {
              const done = completedIds.has(anime.id);
              const isNext = nextAnime !== null && nextAnime.id === anime.id;
              const borderClass = done
                ? "border-secondary opacity-85"
                : isNext
                  ? "border-primary"
                  : "border-outline-variant hover:border-secondary";

              return (
                <article
                  key={anime.id}
                  className={`group relative flex flex-col rounded-lg overflow-hidden bg-surface-container border ${borderClass} h-full transition-transform duration-card-lift ease-card-lift hover:-translate-y-1`}
                >
                  {/* Poster Media */}
                  <button
                    type="button"
                    onClick={() => onOpenTrailer(anime.id)}
                    aria-label={`View details and trailer for ${anime.title}`}
                    className="relative w-full aspect-[3/4] overflow-hidden bg-surface-container-lowest cursor-pointer text-left block focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-inset"
                  >
                    <PosterImage
                      src={anime.poster}
                      alt={`${anime.title} poster`}
                      fallbackTitle={anime.title}
                      fallbackJp={anime.jp}
                    />

                    {/* Rank Number Badge */}
                    <span className="absolute top-2 left-2 z-20 w-7 h-7 rounded-full bg-surface-container-lowest/90 border border-primary flex items-center justify-center font-label text-label-sm text-on-surface tabular-nums">
                      {displayIndexById.get(anime.id) ?? anime.id}
                    </span>

                    {/* Status Ribbon */}
                    {done ? (
                      <span className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded-full bg-secondary text-on-secondary font-label text-label-sm">
                        Done
                      </span>
                    ) : isNext ? (
                      <span className="absolute top-2 right-2 z-20 px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                        Next
                      </span>
                    ) : null}

                    {/* Hover Synopsis Overlay */}
                    <div className="hover-synopsis-overlay absolute inset-0 z-10 p-gutter-sm flex flex-col justify-end gap-gutter-xs opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-card-lift">
                      <div className="flex items-center justify-between font-label text-label-sm text-secondary tabular-nums">
                        <span>{anime.rating} ★</span>
                        <span className="text-primary">{anime.episodes}</span>
                      </div>
                      <p className="font-body text-body-sm text-on-surface line-clamp-4">
                        {anime.synopsis}
                      </p>
                      <span className="w-full inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-DEFAULT bg-primary-container text-on-primary-container font-label text-label-sm whitespace-nowrap">
                        <Play
                          className="w-3.5 h-3.5 fill-current shrink-0"
                          aria-hidden="true"
                        />
                        <span>Details &amp; Trailer</span>
                      </span>
                    </div>
                  </button>

                  {/* Card Body */}
                  <div className="p-gutter-sm flex flex-col flex-1 justify-between gap-gutter-sm">
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => onOpenTrailer(anime.id)}
                        className={`font-title text-title-md cursor-pointer text-left transition-colors ${
                          done
                            ? "line-through text-outline"
                            : "text-on-surface group-hover:text-secondary"
                        }`}
                      >
                        {anime.title}
                      </button>
                      <p className="font-body text-body-sm text-on-surface-variant">
                        {anime.genres[0]} · {anime.year}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-gutter-xs border-t border-outline-variant">
                      <label className="flex items-center gap-1.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          className="anime-check"
                          checked={done}
                          onChange={() => onToggleCompletion(anime.id)}
                          aria-label={`Mark ${anime.title} as completed`}
                        />
                        <span
                          className={`font-label text-label-sm ${
                            done ? "text-secondary" : "text-on-surface-variant"
                          }`}
                        >
                          {done ? "Watched" : "Mark done"}
                        </span>
                      </label>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => onOpenTrailer(anime.id)}
                          className="w-7 h-7 rounded-DEFAULT bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container text-primary flex items-center justify-center transition-colors duration-state-change cursor-pointer shrink-0"
                          title="Watch Trailer & Details"
                          aria-label={`Open details and trailer for ${anime.title}`}
                        >
                          <Play
                            className="w-3.5 h-3.5 fill-current"
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveAnime(anime.id)}
                          className="w-7 h-7 rounded-DEFAULT bg-surface-container-high hover:bg-error/20 text-outline hover:text-error flex items-center justify-center transition-colors duration-state-change cursor-pointer shrink-0"
                          title="Remove from watchlist"
                          aria-label={`Remove ${anime.title} from watchlist`}
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Bottom Checklist, Next Spotlight & Journey Goals */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
        {/* Parchment Checklist */}
        <div className="lg:col-span-5 bg-parchment text-on-parchment rounded-xl p-gutter-lg border-2 border-secondary-container flex flex-col gap-gutter-md h-full">
          <div className="flex items-center justify-between border-b border-on-parchment/20 pb-gutter-sm">
            <h3 className="font-headline text-headline-lg text-on-parchment">
              My Watch Checklist
            </h3>
            <span className="px-gutter-sm py-gutter-xs rounded-full bg-on-parchment/10 text-on-parchment font-label text-label-sm tabular-nums">
              {count} / {total}
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-gutter-md gap-y-gutter-xs">
            {animeList.map((anime, idx) => {
              const done = completedIds.has(anime.id);
              return (
                <label
                  key={anime.id}
                  className="flex items-center gap-gutter-sm py-1 px-1.5 rounded-sm hover:bg-on-parchment/10 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    className="anime-check parchment-check"
                    checked={done}
                    onChange={() => onToggleCompletion(anime.id)}
                  />
                  <span
                    className={`font-body text-body-sm font-semibold tabular-nums ${
                      done ? "line-through opacity-55" : "text-on-parchment"
                    }`}
                  >
                    {idx + 1}. {anime.title}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Bottom Glowing "Next to Watch" Card */}
        <div className="lg:col-span-4 bg-surface-container rounded-xl p-gutter-lg border border-primary flex flex-col items-center justify-center text-center gap-gutter-sm h-full">
          {nextAnime ? (
            <>
              <p className="font-label text-label-sm uppercase tracking-wider text-primary">
                Next to Watch
              </p>
              <h3 className="font-headline text-headline-lg text-secondary lantern-glow">
                {nextAnime.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant max-w-xs text-pretty tabular-nums">
                Target #{displayIndexById.get(nextAnime.id) ?? 1} ·{" "}
                {nextAnime.genres.join(" / ")} · {nextAnime.episodes}
              </p>
              <button
                type="button"
                onClick={() => onOpenTrailer(nextAnime.id)}
                className="mt-gutter-sm inline-flex items-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors duration-state-change cursor-pointer whitespace-nowrap"
              >
                <span>Let&apos;s Begin!</span>
                <PlayCircle className="w-5 h-5" aria-hidden="true" />
              </button>
            </>
          ) : total === 0 ? (
            <div className="text-center flex flex-col items-center gap-gutter-sm py-gutter-sm">
              <Plus className="w-10 h-10 text-primary" aria-hidden="true" />
              <h3 className="font-headline text-headline-lg text-primary">
                Add Your First Anime
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Build your custom anime journey in seconds.
              </p>
              <button
                type="button"
                onClick={onOpenAddModal}
                className="mt-gutter-xs inline-flex items-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Target</span>
              </button>
            </div>
          ) : (
            <div className="text-center flex flex-col items-center gap-gutter-sm py-gutter-sm">
              <Trophy className="w-10 h-10 text-secondary" aria-hidden="true" />
              <h3 className="font-headline text-headline-lg text-secondary lantern-glow">
                All {total} Completed!
              </h3>
              <p className="font-body text-body-md text-on-surface-variant">
                You are officially the Ultimate Anime Fan!
              </p>
              <button
                type="button"
                onClick={onOpenAddModal}
                className="mt-gutter-xs inline-flex items-center gap-1.5 px-gutter-lg py-gutter-sm rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add More Targets</span>
              </button>
            </div>
          )}
        </div>

        {/* Journey Goals Card */}
        <div className="lg:col-span-3 bg-surface-container rounded-xl p-gutter-lg border border-secondary flex flex-col justify-between gap-gutter-md h-full">
          <div>
            <h3 className="font-headline text-headline-lg text-secondary lantern-glow mb-gutter-md">
              Journey Goals
            </h3>
            <ul className="flex flex-col gap-gutter-md">
              {goals.map(({ label, sub, achieved, Icon }) => (
                <li key={label} className="flex items-center gap-gutter-sm">
                  <div
                    className={`w-10 h-10 rounded-DEFAULT flex items-center justify-center border shrink-0 ${
                      achieved
                        ? "bg-secondary text-on-secondary border-secondary"
                        : "bg-surface-container-high text-outline border-outline-variant"
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p
                      className={`font-label text-label-lg ${
                        achieved
                          ? "text-secondary lantern-glow"
                          : "text-on-surface"
                      }`}
                    >
                      {label}
                    </p>
                    <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
                      {sub}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-gutter-md border-t border-outline-variant text-center">
            <span className="inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full bg-surface-container-high text-secondary border border-secondary font-label text-label-sm">
              {getRankLabel(count, total)}
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
