import type { AnimeItem } from "../data/anime";

export interface AnimeSearchResult {
  key: string;
  malId?: number;
  title: string;
  jp: string;
  poster: string;
  studio: string;
  year: string;
  genres: string[];
  episodes: string;
  rating: string;
  trailerId: string;
  highlight: string;
  synopsis: string;
}

interface JikanAnime {
  mal_id: number;
  title: string;
  title_english?: string | null;
  title_japanese?: string | null;
  images?: {
    jpg?: {
      large_image_url?: string | null;
      image_url?: string | null;
    };
  };
  studios?: { name: string }[];
  year?: number | null;
  aired?: { prop?: { from?: { year?: number | null } } };
  genres?: { name: string }[];
  themes?: { name: string }[];
  episodes?: number | null;
  score?: number | null;
  trailer?: {
    youtube_id?: string | null;
    embed_url?: string | null;
  };
  synopsis?: string | null;
  status?: string | null;
}

interface AniListMedia {
  id: number;
  idMal?: number | null;
  title: {
    english?: string | null;
    romaji?: string | null;
    native?: string | null;
  };
  coverImage?: {
    extraLarge?: string | null;
    large?: string | null;
  };
  studios?: {
    nodes?: { name: string }[];
  };
  seasonYear?: number | null;
  startDate?: { year?: number | null };
  genres?: string[];
  episodes?: number | null;
  averageScore?: number | null;
  trailer?: {
    id?: string | null;
    site?: string | null;
  } | null;
  description?: string | null;
  status?: string | null;
}

function cleanSynopsis(raw?: string | null): string {
  if (!raw) return "Added from web search to your personal anime watchlist.";
  return raw
    .replace(/<[^>]*>/g, "")
    .replace(/\[Written by MAL Rewrite\]/gi, "")
    .replace(/\(Source:.*?\)/gi, "")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

function extractYouTubeFromEmbed(embedUrl?: string | null): string {
  if (!embedUrl) return "";
  const match = embedUrl.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : "";
}

function buildHighlight(genres: string[], studio: string, score: string): string {
  const genreText = genres.slice(0, 2).join(" & ");
  if (score !== "N/A" && genreText) {
    return `${genreText} pick from ${studio} rated ${score} by anime fans.`;
  }
  if (genreText) {
    return `${genreText} series crafted by ${studio}.`;
  }
  return `Added from your web search — produced by ${studio}.`;
}

async function searchViaJikan(
  query: string,
  signal?: AbortSignal
): Promise<AnimeSearchResult[]> {
  const url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(
    query
  )}&limit=12&sfw=true`;
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`Jikan API returned ${response.status}`);
  }
  const json = (await response.json()) as { data?: JikanAnime[] };
  const items = Array.isArray(json.data) ? json.data : [];

  return items.map((item) => {
    const title = (item.title_english || item.title || "Untitled Anime").trim();
    const studio = item.studios?.[0]?.name || "Unknown Studio";
    const yearNum = item.year ?? item.aired?.prop?.from?.year;
    const year = yearNum ? String(yearNum) : "TBA";
    const genresList = [
      ...(item.genres?.map((g) => g.name) ?? []),
      ...(item.themes?.map((t) => t.name) ?? []),
    ];
    const uniqueGenres = Array.from(new Set(genresList)).slice(0, 3);
    const genres = uniqueGenres.length > 0 ? uniqueGenres : ["Anime"];
    const episodes =
      item.episodes && item.episodes > 0
        ? `${item.episodes} Eps`
        : item.status?.toLowerCase().includes("airing")
          ? "Airing"
          : "TBA";
    const rating =
      typeof item.score === "number" && item.score > 0
        ? item.score.toFixed(1)
        : "N/A";
    const trailerId =
      item.trailer?.youtube_id ||
      extractYouTubeFromEmbed(item.trailer?.embed_url) ||
      "";
    const poster =
      item.images?.jpg?.large_image_url || item.images?.jpg?.image_url || "";

    return {
      key: `mal-${item.mal_id}`,
      malId: item.mal_id,
      title,
      jp: item.title_japanese || title,
      poster,
      studio,
      year,
      genres,
      episodes,
      rating,
      trailerId,
      highlight: buildHighlight(genres, studio, rating),
      synopsis: cleanSynopsis(item.synopsis),
    };
  });
}

async function searchViaAniList(
  query: string,
  signal?: AbortSignal
): Promise<AnimeSearchResult[]> {
  const gql = `
    query ($search: String) {
      Page(page: 1, perPage: 12) {
        media(search: $search, type: ANIME, isAdult: false) {
          id
          idMal
          title { english romaji native }
          coverImage { extraLarge large }
          studios(isMain: true) { nodes { name } }
          seasonYear
          startDate { year }
          genres
          episodes
          averageScore
          trailer { id site }
          description(asHtml: false)
          status
        }
      }
    }
  `;

  const response = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query: gql, variables: { search: query } }),
    signal,
  });

  if (!response.ok) {
    throw new Error(`AniList API returned ${response.status}`);
  }

  const json = (await response.json()) as {
    data?: { Page?: { media?: AniListMedia[] } };
  };
  const items = json.data?.Page?.media ?? [];

  return items.map((item) => {
    const title = (
      item.title.english ||
      item.title.romaji ||
      "Untitled Anime"
    ).trim();
    const studio = item.studios?.nodes?.[0]?.name || "Unknown Studio";
    const yearNum = item.seasonYear ?? item.startDate?.year;
    const year = yearNum ? String(yearNum) : "TBA";
    const genres =
      item.genres && item.genres.length > 0
        ? item.genres.slice(0, 3)
        : ["Anime"];
    const episodes =
      item.episodes && item.episodes > 0
        ? `${item.episodes} Eps`
        : item.status === "RELEASING"
          ? "Airing"
          : "TBA";
    const rating =
      typeof item.averageScore === "number" && item.averageScore > 0
        ? (item.averageScore / 10).toFixed(1)
        : "N/A";
    const trailerId =
      item.trailer?.site === "youtube" && item.trailer.id
        ? item.trailer.id
        : "";
    const poster = item.coverImage?.extraLarge || item.coverImage?.large || "";

    return {
      key: item.idMal ? `mal-${item.idMal}` : `al-${item.id}`,
      malId: item.idMal ?? undefined,
      title,
      jp: item.title.native || title,
      poster,
      studio,
      year,
      genres,
      episodes,
      rating,
      trailerId,
      highlight: buildHighlight(genres, studio, rating),
      synopsis: cleanSynopsis(item.description),
    };
  });
}

export async function searchAnimeOnline(
  query: string,
  signal?: AbortSignal
): Promise<AnimeSearchResult[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  try {
    return await searchViaJikan(trimmed, signal);
  } catch (err) {
    if (signal?.aborted) throw err;
    return await searchViaAniList(trimmed, signal);
  }
}

export function resultToAnimeItem(
  result: AnimeSearchResult,
  nextId: number
): AnimeItem {
  return {
    id: nextId,
    malId: result.malId,
    isCustom: true,
    title: result.title,
    jp: result.jp,
    poster: result.poster,
    studio: result.studio,
    year: result.year,
    genres: result.genres,
    galleryGenres: result.genres,
    episodes: result.episodes,
    rating: result.rating,
    trailerId: result.trailerId,
    highlight: result.highlight,
    synopsis: result.synopsis,
  };
}

export function isResultInWatchlist(
  result: AnimeSearchResult,
  list: AnimeItem[]
): AnimeItem | undefined {
  const normTitle = result.title.trim().toLowerCase();
  return list.find(
    (item) =>
      (result.malId !== undefined &&
        item.malId !== undefined &&
        item.malId === result.malId) ||
      item.title.trim().toLowerCase() === normTitle
  );
}
