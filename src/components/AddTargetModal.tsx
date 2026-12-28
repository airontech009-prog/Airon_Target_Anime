import { FormEvent, useEffect, useRef, useState } from "react";
import {
  Search,
  X,
  Plus,
  Check,
  Loader2,
  Globe,
  PenSquare,
  Star,
  AlertCircle,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { AnimeItem, extractYouTubeId } from "../data/anime";
import {
  AnimeSearchResult,
  isResultInWatchlist,
  searchAnimeOnline,
} from "../services/animeSearch";
import { PosterImage } from "./PosterImage";

interface AddTargetModalProps {
  open: boolean;
  animeList: AnimeItem[];
  removedCount: number;
  onClose: () => void;
  onAddSearchResult: (result: AnimeSearchResult) => void;
  onAddCustomAnime: (item: Omit<AnimeItem, "id">) => void;
  onRemoveAnime: (id: number) => void;
  onRestoreDefaults: () => void;
}

type ModalTab = "web" | "manual";

const POPULAR_SUGGESTIONS = [
  "Attack on Titan",
  "Frieren",
  "Solo Leveling",
  "Fullmetal Alchemist",
  "Hunter x Hunter",
  "Bleach",
  "One Punch Man",
  "Mob Psycho 100",
];

export function AddTargetModal({
  open,
  animeList,
  removedCount,
  onClose,
  onAddSearchResult,
  onAddCustomAnime,
  onRemoveAnime,
  onRestoreDefaults,
}: AddTargetModalProps) {
  const [tab, setTab] = useState<ModalTab>("web");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<AnimeSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  // Manual form state
  const [manualTitle, setManualTitle] = useState("");
  const [manualJp, setManualJp] = useState("");
  const [manualPoster, setManualPoster] = useState("");
  const [manualStudio, setManualStudio] = useState("");
  const [manualYear, setManualYear] = useState(String(new Date().getFullYear()));
  const [manualEpisodes, setManualEpisodes] = useState("");
  const [manualRating, setManualRating] = useState("");
  const [manualGenres, setManualGenres] = useState("");
  const [manualTrailer, setManualTrailer] = useState("");
  const [manualSynopsis, setManualSynopsis] = useState("");
  const [manualError, setManualError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (open && tab === "web") {
      const id = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [open, tab]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  async function runSearch(searchTerm: string) {
    const trimmed = searchTerm.trim();
    if (!trimmed) {
      setResults([]);
      setHasSearched(false);
      setError(null);
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const items = await searchAnimeOnline(trimmed, controller.signal);
      if (!controller.signal.aborted) {
        setResults(items);
      }
    } catch (err) {
      if (controller.signal.aborted) return;
      console.error("Anime search failed:", err);
      setResults([]);
      setError(
        "Could not reach the anime database right now. Try again or use Add Manually."
      );
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }

  function handleSearchSubmit(e: FormEvent) {
    e.preventDefault();
    void runSearch(query);
  }

  function handleSuggestionClick(suggestion: string) {
    setQuery(suggestion);
    void runSearch(suggestion);
  }

  function handleManualSubmit(e: FormEvent) {
    e.preventDefault();
    const title = manualTitle.trim();
    if (!title) {
      setManualError("Please enter an anime title.");
      return;
    }
    const alreadyExists = animeList.some(
      (a) => a.title.trim().toLowerCase() === title.toLowerCase()
    );
    if (alreadyExists) {
      setManualError(`"${title}" is already in your watchlist.`);
      return;
    }

    const parsedGenres = manualGenres
      .split(",")
      .map((g) => g.trim())
      .filter(Boolean);
    const genres = parsedGenres.length > 0 ? parsedGenres.slice(0, 3) : ["Anime"];
    const studio = manualStudio.trim() || "Custom Pick";
    const year = manualYear.trim() || String(new Date().getFullYear());
    const episodes = manualEpisodes.trim() || "TBA";
    const rating = manualRating.trim() || "N/A";
    const trailerId = extractYouTubeId(manualTrailer);
    const synopsis =
      manualSynopsis.trim() ||
      "Added manually to your personal anime watchlist.";

    onAddCustomAnime({
      title,
      jp: manualJp.trim() || title,
      poster: manualPoster.trim(),
      studio,
      year,
      genres,
      galleryGenres: genres,
      episodes,
      rating,
      trailerId,
      highlight: `${genres.join(" & ")} target added manually.`,
      synopsis,
      isCustom: true,
    });

    setManualTitle("");
    setManualJp("");
    setManualPoster("");
    setManualStudio("");
    setManualEpisodes("");
    setManualRating("");
    setManualGenres("");
    setManualTrailer("");
    setManualSynopsis("");
    setManualError(null);
    onClose();
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Add anime target"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface-container-lowest/85"
    >
      <div className="w-full max-w-4xl bg-surface-container rounded-xl border border-primary max-h-[90vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="p-gutter-lg pb-gutter-md border-b border-outline-variant flex items-start justify-between gap-gutter-md shrink-0">
          <div>
            <p className="font-label text-label-sm uppercase tracking-wider text-secondary">
              Expand Your Journey
            </p>
            <h2 className="font-headline text-headline-lg text-primary">
              Add Anime Target
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add target modal"
            className="w-9 h-9 rounded-full bg-surface-container-high hover:bg-primary-container hover:text-on-primary-container text-on-surface flex items-center justify-center border border-outline-variant transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Tabs & Restore Defaults */}
        <div className="px-gutter-lg py-gutter-sm border-b border-outline-variant bg-surface-container-low flex flex-wrap items-center justify-between gap-gutter-sm shrink-0">
          <div className="flex items-center gap-gutter-sm" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "web"}
              onClick={() => setTab("web")}
              className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full font-label text-label-lg transition-colors cursor-pointer ${
                tab === "web"
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container-high text-on-surface-variant border border-outline-variant hover:border-primary"
              }`}
            >
              <Globe className="w-4 h-4" aria-hidden="true" />
              <span>Search Web</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "manual"}
              onClick={() => setTab("manual")}
              className={`inline-flex items-center gap-1.5 px-gutter-md py-gutter-xs rounded-full font-label text-label-lg transition-colors cursor-pointer ${
                tab === "manual"
                  ? "bg-primary-container text-on-primary-container"
                  : "bg-surface-container-high text-on-surface-variant border border-outline-variant hover:border-primary"
              }`}
            >
              <PenSquare className="w-4 h-4" aria-hidden="true" />
              <span>Add Manually</span>
            </button>
          </div>

          {removedCount > 0 && (
            <button
              type="button"
              onClick={onRestoreDefaults}
              className="inline-flex items-center gap-1.5 px-gutter-sm py-1 rounded-full bg-surface-container-high border border-secondary text-secondary hover:bg-secondary hover:text-on-secondary font-label text-label-sm transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore {removedCount} Default</span>
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-gutter-lg overflow-y-auto flex-1 flex flex-col gap-gutter-md">
          {tab === "web" ? (
            <>
              <form
                onSubmit={handleSearchSubmit}
                className="flex flex-col sm:flex-row gap-gutter-sm"
              >
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-outline absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search any anime on the web (e.g. Attack on Titan, Frieren)..."
                    aria-label="Search anime on the web"
                    className="w-full pl-10 pr-gutter-md py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-md focus:border-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="inline-flex items-center justify-center gap-1.5 px-gutter-lg py-2.5 rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary disabled:opacity-50 font-label text-label-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {loading ? (
                    <Loader2
                      className="w-4 h-4 animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <Search className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{loading ? "Searching..." : "Search"}</span>
                </button>
              </form>

              {/* Quick Suggestions */}
              <div className="flex flex-wrap items-center gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant mr-1">
                  Popular:
                </span>
                {POPULAR_SUGGESTIONS.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => handleSuggestionClick(name)}
                    className="px-gutter-sm py-1 rounded-full bg-surface-container-high border border-outline-variant hover:border-secondary hover:text-secondary text-on-surface-variant font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {name}
                  </button>
                ))}
              </div>

              {/* Search States */}
              {loading && (
                <div className="py-12 flex flex-col items-center justify-center gap-gutter-sm text-on-surface-variant">
                  <Loader2
                    className="w-8 h-8 text-primary animate-spin"
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-md">
                    Searching anime database for &ldquo;{query.trim()}&rdquo;...
                  </p>
                </div>
              )}

              {!loading && error && (
                <div className="p-gutter-lg rounded-xl bg-surface-container-low border border-error/60 flex flex-col items-center text-center gap-gutter-sm">
                  <AlertCircle
                    className="w-8 h-8 text-error"
                    aria-hidden="true"
                  />
                  <p className="font-body text-body-md text-on-surface">
                    {error}
                  </p>
                  <div className="flex items-center gap-gutter-sm">
                    <button
                      type="button"
                      onClick={() => void runSearch(query)}
                      className="px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm cursor-pointer"
                    >
                      Retry Search
                    </button>
                    <button
                      type="button"
                      onClick={() => setTab("manual")}
                      className="px-gutter-md py-gutter-xs rounded-full bg-surface-container-high border border-outline-variant text-on-surface font-label text-label-sm cursor-pointer"
                    >
                      Add Manually
                    </button>
                  </div>
                </div>
              )}

              {!loading && !error && !hasSearched && (
                <div className="py-10 px-gutter-md rounded-xl bg-surface-container-low border border-dashed border-outline-variant text-center flex flex-col items-center gap-gutter-xs">
                  <Globe
                    className="w-8 h-8 text-primary/80"
                    aria-hidden="true"
                  />
                  <p className="font-title text-title-md text-on-surface">
                    Find your next target anime
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant max-w-md">
                    Search MyAnimeList / AniList directly to pull official
                    posters, ratings, episode counts, synopses, and trailers
                    straight into your watchlist.
                  </p>
                </div>
              )}

              {!loading && !error && hasSearched && results.length === 0 && (
                <div className="py-10 px-gutter-md rounded-xl bg-surface-container-low border border-outline-variant text-center flex flex-col items-center gap-gutter-xs">
                  <Search
                    className="w-8 h-8 text-outline"
                    aria-hidden="true"
                  />
                  <p className="font-title text-title-md text-on-surface">
                    No anime found for &ldquo;{query.trim()}&rdquo;
                  </p>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Try a different title or switch to Add Manually.
                  </p>
                </div>
              )}

              {!loading && !error && results.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
                  {results.map((item) => {
                    const existing = isResultInWatchlist(item, animeList);
                    return (
                      <article
                        key={item.key}
                        className={`flex gap-gutter-sm p-gutter-sm rounded-lg bg-surface-container-low border transition-colors ${
                          existing
                            ? "border-secondary/80"
                            : "border-outline-variant hover:border-primary"
                        }`}
                      >
                        <div className="w-20 aspect-[3/4] rounded-sm overflow-hidden border border-outline-variant bg-surface-container-lowest shrink-0">
                          <PosterImage
                            src={item.poster}
                            alt={`${item.title} poster`}
                            fallbackTitle={item.title}
                            fallbackJp={item.jp}
                          />
                        </div>

                        <div className="flex-1 min-w-0 flex flex-col justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="font-title text-title-md text-on-surface truncate">
                              {item.title}
                            </h3>
                            <p className="font-body text-body-sm text-on-surface-variant truncate tabular-nums">
                              {item.studio} · {item.year} · {item.episodes}
                            </p>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1">
                              {item.rating !== "N/A" && (
                                <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full bg-surface-container-high text-secondary font-label text-[11px] tabular-nums">
                                  <Star
                                    className="w-3 h-3 fill-current"
                                    aria-hidden="true"
                                  />
                                  {item.rating}
                                </span>
                              )}
                              {item.genres.slice(0, 2).map((g) => (
                                <span
                                  key={g}
                                  className="px-1.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant font-label text-[11px]"
                                >
                                  {g}
                                </span>
                              ))}
                            </div>
                            <p className="font-body text-body-sm text-on-surface-variant/85 line-clamp-2 mt-1.5">
                              {item.synopsis}
                            </p>
                          </div>

                          <div className="flex items-center justify-end gap-gutter-xs">
                            {existing ? (
                              <>
                                <span className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-DEFAULT bg-surface-container-high border border-secondary text-secondary font-label text-label-sm">
                                  <Check
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>In Watchlist</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onRemoveAnime(existing.id)}
                                  aria-label={`Remove ${existing.title} from watchlist`}
                                  title="Remove from watchlist"
                                  className="inline-flex items-center gap-1 px-2 py-1 rounded-DEFAULT bg-surface-container-high border border-outline-variant text-error hover:border-error font-label text-label-sm cursor-pointer transition-colors"
                                >
                                  <Trash2
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Remove</span>
                                </button>
                              </>
                            ) : (
                              <button
                                type="button"
                                onClick={() => onAddSearchResult(item)}
                                className="inline-flex items-center gap-1 px-gutter-md py-1 rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-sm transition-colors cursor-pointer"
                              >
                                <Plus
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                                <span>Add Target</span>
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <form
              onSubmit={handleManualSubmit}
              className="flex flex-col gap-gutter-md"
            >
              {manualError && (
                <div className="p-gutter-sm rounded-DEFAULT bg-surface-container-low border border-error text-error font-body text-body-sm flex items-center gap-gutter-xs">
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{manualError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    Title *
                  </span>
                  <input
                    type="text"
                    required
                    value={manualTitle}
                    onChange={(e) => setManualTitle(e.target.value)}
                    placeholder="e.g. Frieren: Beyond Journey's End"
                    className="px-gutter-md py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    Japanese Title (optional)
                  </span>
                  <input
                    type="text"
                    value={manualJp}
                    onChange={(e) => setManualJp(e.target.value)}
                    placeholder="e.g. 葬送のフリーレン"
                    className="px-gutter-md py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    Studio
                  </span>
                  <input
                    type="text"
                    value={manualStudio}
                    onChange={(e) => setManualStudio(e.target.value)}
                    placeholder="e.g. Madhouse"
                    className="px-gutter-md py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    Genres (comma-separated)
                  </span>
                  <input
                    type="text"
                    value={manualGenres}
                    onChange={(e) => setManualGenres(e.target.value)}
                    placeholder="e.g. Adventure, Fantasy"
                    className="px-gutter-md py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                  />
                </label>

                <div className="grid grid-cols-3 gap-gutter-sm sm:col-span-2">
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface">
                      Year
                    </span>
                    <input
                      type="text"
                      value={manualYear}
                      onChange={(e) => setManualYear(e.target.value)}
                      placeholder="2024"
                      className="px-gutter-sm py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface">
                      Episodes
                    </span>
                    <input
                      type="text"
                      value={manualEpisodes}
                      onChange={(e) => setManualEpisodes(e.target.value)}
                      placeholder="28 Eps"
                      className="px-gutter-sm py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-on-surface">
                      Rating
                    </span>
                    <input
                      type="text"
                      value={manualRating}
                      onChange={(e) => setManualRating(e.target.value)}
                      placeholder="9.1"
                      className="px-gutter-sm py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    Poster Image URL (optional)
                  </span>
                  <input
                    type="url"
                    value={manualPoster}
                    onChange={(e) => setManualPoster(e.target.value)}
                    placeholder="https://..."
                    className="px-gutter-md py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-on-surface">
                    YouTube Trailer URL or ID (optional)
                  </span>
                  <input
                    type="text"
                    value={manualTrailer}
                    onChange={(e) => setManualTrailer(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="px-gutter-md py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-1 sm:col-span-2">
                  <span className="font-label text-label-sm text-on-surface">
                    Synopsis (optional)
                  </span>
                  <textarea
                    rows={3}
                    value={manualSynopsis}
                    onChange={(e) => setManualSynopsis(e.target.value)}
                    placeholder="Short description of the anime..."
                    className="px-gutter-md py-2 rounded-DEFAULT bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline font-body text-body-sm focus:border-primary focus:outline-none resize-none"
                  />
                </label>
              </div>

              <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-md py-gutter-xs rounded-DEFAULT bg-surface-container-high border border-outline-variant text-on-surface hover:border-primary font-label text-label-lg cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-gutter-lg py-gutter-xs rounded-DEFAULT bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-lg transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add to Watchlist</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
