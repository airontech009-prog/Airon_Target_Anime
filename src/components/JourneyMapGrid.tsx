import type { AnimeItem } from "../data/anime";
import { PosterImage } from "./PosterImage";
import { Check } from "lucide-react";

interface JourneyMapGridProps {
  animeList: AnimeItem[];
  completedIds?: Set<number>;
  onSelectAnime?: (id: number) => void;
}

export function JourneyMapGrid({
  animeList,
  completedIds,
  onSelectAnime,
}: JourneyMapGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 sm:gap-2.5 p-2 sm:p-3 bg-surface-container-lowest rounded-lg border border-outline-variant">
      {animeList.map((anime, idx) => {
        const done = completedIds?.has(anime.id) ?? false;
        const inner = (
          <>
            <PosterImage
              src={anime.poster}
              alt={`${anime.title} poster`}
              fallbackTitle={anime.title}
              fallbackJp={anime.jp}
              className="w-full h-full object-cover object-top"
              loading="eager"
            />
            <div className="poster-scrim absolute inset-0 flex flex-col justify-between p-1.5">
              <div className="flex items-center justify-between">
                <span className="w-5 h-5 rounded-full bg-surface-container-lowest/90 border border-primary text-on-surface font-label text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {idx + 1}
                </span>
                {done && (
                  <span className="w-5 h-5 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" aria-hidden="true" />
                  </span>
                )}
              </div>
              <p className="font-title text-[11px] font-bold text-on-surface leading-tight truncate">
                {anime.title}
              </p>
            </div>
          </>
        );

        if (onSelectAnime) {
          return (
            <button
              key={anime.id}
              type="button"
              onClick={() => onSelectAnime(anime.id)}
              aria-label={`Open ${anime.title}`}
              className={`relative aspect-[3/4] rounded-sm overflow-hidden border text-left cursor-pointer transition-transform duration-state-change hover:scale-[1.03] ${
                done
                  ? "border-secondary"
                  : "border-outline-variant hover:border-primary"
              }`}
            >
              {inner}
            </button>
          );
        }

        return (
          <div
            key={anime.id}
            className="relative aspect-[3/4] rounded-sm overflow-hidden border border-outline-variant"
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
}
