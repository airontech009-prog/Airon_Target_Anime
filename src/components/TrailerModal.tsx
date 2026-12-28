import { useEffect, useState } from "react";
import {
  X,
  Volume2,
  VolumeX,
  ChevronLeft,
  ChevronRight,
  Trash2,
  PlayCircle,
} from "lucide-react";
import {
  AnimeItem,
  getYouTubeEmbedUrl,
  getYouTubeSearchUrl,
  getYouTubeWatchUrl,
} from "../data/anime";
import { PosterImage } from "./PosterImage";

interface TrailerModalProps {
  animeList: AnimeItem[];
  animeId: number | null;
  completedIds: Set<number>;
  onClose: () => void;
  onSelectAnime: (id: number) => void;
  onToggleCompletion: (id: number) => void;
  onRemoveAnime: (id: number) => void;
}

export function TrailerModal({
  animeList,
  animeId,
  completedIds,
  onClose,
  onSelectAnime,
  onToggleCompletion,
  onRemoveAnime,
}: TrailerModalProps) {
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    setMuted(false);
  }, [animeId]);

  const currentIndex =
    animeId === null ? -1 : animeList.findIndex((a) => a.id === animeId);

  useEffect(() => {
    if (currentIndex === -1 || animeList.length === 0) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && animeList.length > 1) {
        const prevIdx = (currentIndex - 1 + animeList.length) % animeList.length;
        onSelectAnime(animeList[prevIdx].id);
      } else if (e.key === "ArrowRight" && animeList.length > 1) {
        const nextIdx = (currentIndex + 1) % animeList.length;
        onSelectAnime(animeList[nextIdx].id);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentIndex, animeList, onClose, onSelectAnime]);

  if (currentIndex === -1) return null;
  const anime = animeList[currentIndex];
  if (!anime) return null;

  const done = completedIds.has(anime.id);
  const prevIdx = (currentIndex - 1 + animeList.length) % animeList.length;
  const nextIdx = (currentIndex + 1) % animeList.length;
  const prevId = animeList[prevIdx].id;
  const nextId = animeList[nextIdx].id;
  const embedUrl = getYouTubeEmbedUrl(anime, muted);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${anime.title} details and trailer`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-surface-container-lowest/85"
    >
      <div className="w-full max-w-3xl bg-surface-container rounded-xl overflow-hidden border border-primary max-h-[92vh] overflow-y-auto">
        <div className="relative w-full aspect-video bg-surface-container-lowest">
          {embedUrl ? (
            <iframe
              key={`${anime.id}-${muted ? "m" : "u"}`}
              className="w-full h-full border-0"
              src={embedUrl}
              title={`${anime.title} Official Trailer`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center bg-gradient-to-br from-surface-container-high via-surface to-surface-container-lowest">
              <PlayCircle
                className="w-12 h-12 text-primary/80"
                aria-hidden="true"
              />
              <p className="font-title text-title-md text-on-surface">
                No embedded trailer available for {anime.title}
              </p>
              <a
                href={getYouTubeSearchUrl(anime)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary font-label text-label-sm transition-colors"
              >
                Search Trailer on YouTube
              </a>
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-surface-container-lowest/90 hover:bg-primary-container hover:text-on-primary-container text-on-surface flex items-center justify-center border border-outline-variant transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-gutter-lg py-gutter-sm bg-surface-container-lowest border-b border-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
          <span className="font-body text-body-sm text-on-surface-variant">
            {embedUrl ? "Preview blocked?" : "Watch official trailer:"}
          </span>
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {embedUrl && (
              <a
                href={getYouTubeWatchUrl(anime)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-sm py-1 rounded-DEFAULT bg-surface-container-high text-primary border border-outline-variant hover:border-primary font-label text-label-sm transition-colors"
              >
                Open on YouTube
              </a>
            )}
            <a
              href={getYouTubeSearchUrl(anime)}
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-sm py-1 rounded-DEFAULT bg-surface-container-high text-secondary border border-outline-variant hover:border-secondary font-label text-label-sm transition-colors"
            >
              Search Trailer
            </a>
          </div>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex flex-col sm:flex-row gap-gutter-md items-start">
            <div className="w-24 sm:w-28 aspect-[3/4] rounded-lg overflow-hidden border border-primary shrink-0">
              <PosterImage
                src={anime.poster}
                alt={`${anime.title} poster`}
                fallbackTitle={anime.title}
                fallbackJp={anime.jp}
                loading="eager"
              />
            </div>

            <div className="flex-1 flex flex-col gap-gutter-sm min-w-0">
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-sm">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-surface-container-high text-primary border border-outline-variant font-label text-label-sm tabular-nums">
                    #{currentIndex + 1} · {anime.jp}
                  </span>
                  <span className="font-label text-label-sm text-secondary tabular-nums">
                    {anime.rating} ★
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {anime.studio} · {anime.year} · {anime.episodes}
                  </span>
                </div>

                {embedUrl && (
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    className="inline-flex items-center gap-1 px-gutter-sm py-1 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary font-label text-label-sm cursor-pointer whitespace-nowrap"
                  >
                    {muted ? (
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>{muted ? "Unmute" : "Mute"}</span>
                  </button>
                )}
              </div>

              <h2 className="font-title text-headline-md text-on-surface">
                {anime.title}
              </h2>

              <div className="flex flex-wrap gap-1.5">
                {anime.genres.map((g) => (
                  <span
                    key={g}
                    className="px-gutter-sm py-0.5 rounded-full font-label text-label-sm bg-surface-container-high text-on-surface-variant border border-outline-variant"
                  >
                    {g}
                  </span>
                ))}
              </div>

              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {anime.synopsis}
              </p>

              <div className="p-gutter-sm rounded-DEFAULT bg-surface-container-low border border-outline-variant">
                <p className="font-body text-body-sm text-secondary">
                  Why Watch:{" "}
                  <span className="text-on-surface">{anime.highlight}</span>
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-outline-variant">
            <div className="flex items-center gap-gutter-sm">
              {animeList.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => onSelectAnime(prevId)}
                    className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary font-label text-label-sm cursor-pointer tabular-nums"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                    <span>#{prevIdx + 1}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectAnime(nextId)}
                    className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary font-label text-label-sm cursor-pointer tabular-nums"
                  >
                    <span>#{nextIdx + 1}</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </>
              )}

              <button
                type="button"
                onClick={() => onRemoveAnime(anime.id)}
                className="inline-flex items-center gap-1 px-gutter-sm py-gutter-xs rounded-DEFAULT bg-surface-container-high text-error border border-outline-variant hover:border-error font-label text-label-sm cursor-pointer"
                title="Remove from watchlist"
              >
                <Trash2 className="w-4 h-4" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <label
                className={`flex items-center gap-gutter-sm cursor-pointer select-none px-gutter-md py-gutter-xs rounded-DEFAULT font-label text-label-lg ${
                  done
                    ? "bg-surface-container-high text-secondary border border-secondary"
                    : "bg-primary-container text-on-primary-container"
                }`}
              >
                <input
                  type="checkbox"
                  className="anime-check"
                  checked={done}
                  onChange={() => onToggleCompletion(anime.id)}
                />
                <span>{done ? "Completed (Uncheck)" : "Mark as Completed"}</span>
              </label>

              <button
                type="button"
                onClick={onClose}
                className="px-gutter-md py-gutter-xs rounded-DEFAULT bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary font-label text-label-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
