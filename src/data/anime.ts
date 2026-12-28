import poster01 from "../assets/posters/01-sakamoto-days.png";
import poster02 from "../assets/posters/02-vinland-saga.jpg";
import poster03 from "../assets/posters/03-death-note.jpg";
import poster04 from "../assets/posters/04-chainsaw-man.png";
import poster05 from "../assets/posters/05-demon-slayer.jpg";
import poster06 from "../assets/posters/06-haikyu.png";
import poster07 from "../assets/posters/07-jujutsu-kaisen.jpg";
import poster08 from "../assets/posters/08-dr-stone.jpg";
import poster09 from "../assets/posters/09-black-clover.png";
import poster10 from "../assets/posters/10-my-hero-academia.jpg";
import poster11 from "../assets/posters/11-tokyo-revengers.jpg";
import poster12 from "../assets/posters/12-spy-x-family.jpg";
import poster13 from "../assets/posters/13-naruto.jpg";
import poster14 from "../assets/posters/14-one-piece.jpg";

export interface AnimeItem {
  id: number;
  title: string;
  jp: string;
  poster: string;
  studio: string;
  year: string;
  genres: string[];
  galleryGenres: string[];
  episodes: string;
  rating: string;
  trailerId: string;
  highlight: string;
  synopsis: string;
  malId?: number;
  isCustom?: boolean;
}

export const AIRON_POSTER_IMAGE =
  "/src/assets/images/airon_studio_art_1798426489455.jpg";

export const GALLERY_GENRES = [
  "all",
  "Action",
  "Dark Fantasy",
  "Adventure",
  "Comedy",
  "Thriller",
] as const;

export type GalleryGenre = (typeof GALLERY_GENRES)[number];

export const ANIME_LIST: AnimeItem[] = [
  {
    id: 1,
    title: "Sakamoto Days",
    jp: "サカモトデイズ",
    poster: poster01,
    studio: "TMS Entertainment",
    year: "2025",
    genres: ["Action", "Comedy"],
    galleryGenres: ["Action", "Comedy"],
    episodes: "11+ Eps",
    rating: "8.4",
    trailerId: "CdnMoPIgC5s",
    highlight:
      "John Wick meets cozy convenience-store slice of life with kinetic fight choreography.",
    synopsis:
      "A legendary retired hitman living peacefully as a convenience store owner must protect his family from assassins without breaking his no-kill rule.",
  },
  {
    id: 2,
    title: "Vinland Saga",
    jp: "ヴィンランド・サガ",
    poster: poster02,
    studio: "Wit / MAPPA",
    year: "2019",
    genres: ["Seinen", "Historical"],
    galleryGenres: ["Seinen", "Historical"],
    episodes: "48 Eps",
    rating: "8.8",
    trailerId: "f8JrZ7Q_p-8",
    highlight: "One of the finest character redemption arcs in modern anime.",
    synopsis:
      "Young Thorfinn seeks revenge against the mercenary leader who killed his father, only to discover the true meaning of a warrior in a brutal Viking age.",
  },
  {
    id: 3,
    title: "Death Note",
    jp: "デスノート",
    poster: poster03,
    studio: "Madhouse",
    year: "2006",
    genres: ["Thriller", "Mystery"],
    galleryGenres: ["Thriller", "Mystery"],
    episodes: "37 Eps",
    rating: "8.6",
    trailerId: "NlJZ-YgAt-c",
    highlight:
      "Razor-sharp psychological chess match between Light Yagami and L.",
    synopsis:
      "A brilliant high school student finds a supernatural notebook that kills anyone whose name is written inside, sparking a tense cat-and-mouse war with L.",
  },
  {
    id: 4,
    title: "Chainsaw Man",
    jp: "チェンソーマン",
    poster: poster04,
    studio: "MAPPA",
    year: "2022",
    genres: ["Action", "Dark Fantasy"],
    galleryGenres: ["Action", "Dark Fantasy"],
    episodes: "12 Eps",
    rating: "8.5",
    trailerId: "v4yLeNt-kCU",
    highlight:
      "Cinematic framing, wild devil-hunting chaos, and unforgettable ending themes.",
    synopsis:
      "Denji merges with his pet chainsaw devil Pochita to survive, becoming a Public Safety Devil Hunter in a gritty, chaotic world.",
  },
  {
    id: 5,
    title: "Demon Slayer",
    jp: "鬼滅の刃",
    poster: poster05,
    studio: "ufotable",
    year: "2019",
    genres: ["Action", "Supernatural"],
    galleryGenres: ["Action", "Supernatural"],
    episodes: "55+ Eps",
    rating: "8.6",
    trailerId: "VQGCKyvzIM4",
    highlight:
      "Breathtaking Water & Sun Breathing animation paired with fierce sibling devotion.",
    synopsis:
      "After demons slaughter his family and curse his sister Nezuko, Tanjiro trains as a Demon Slayer to avenge them and find a cure.",
  },
  {
    id: 6,
    title: "Haikyu!!",
    jp: "ハイキュー!!",
    poster: poster06,
    studio: "Production I.G",
    year: "2014",
    genres: ["Sports", "Shonen"],
    galleryGenres: ["Sports", "Shonen"],
    episodes: "85+ Eps",
    rating: "8.7",
    trailerId: "9kLRkH9zC5k",
    highlight:
      "Pure adrenaline and teamwork that makes every rally feel like a championship final.",
    synopsis:
      "Determined despite his short stature, Shoyo Hinata joins Karasuno High's volleyball team and pairs up with his rival setter to reach Nationals.",
  },
  {
    id: 7,
    title: "Jujutsu Kaisen",
    jp: "呪術廻戦",
    poster: poster07,
    studio: "MAPPA",
    year: "2020",
    genres: ["Action", "Dark Fantasy"],
    galleryGenres: ["Action", "Dark Fantasy"],
    episodes: "47+ Eps",
    rating: "8.6",
    trailerId: "RIyb52EMx8c",
    highlight:
      "Domain Expansions, Satoru Gojo, and relentless Shibuya-scale stakes.",
    synopsis:
      "Yuji Itadori swallows a cursed finger to save his friends and enters Tokyo Jujutsu High under the guidance of the unstoppable Satoru Gojo.",
  },
  {
    id: 8,
    title: "Dr. Stone",
    jp: "ドクターストーン",
    poster: poster08,
    studio: "TMS Entertainment",
    year: "2019",
    genres: ["Sci-Fi", "Adventure"],
    galleryGenres: ["Sci-Fi", "Adventure"],
    episodes: "57+ Eps",
    rating: "8.3",
    trailerId: "pon9R5n5dMk",
    highlight:
      "Rebuilding 2 million years of human science from scratch—10 billion percent exhilarating.",
    synopsis:
      "After a mysterious flash turns humanity to stone for 3,700 years, genius scientist Senku Ishigami vows to rebuild civilization with science.",
  },
  {
    id: 9,
    title: "Black Clover",
    jp: "ブラッククローバー",
    poster: poster09,
    studio: "Pierrot",
    year: "2017",
    genres: ["Fantasy", "Action"],
    galleryGenres: ["Action", "Fantasy"],
    episodes: "170 Eps",
    rating: "8.2",
    trailerId: "PrgxJ1_sUcs",
    highlight:
      "The Black Bulls squad chemistry and Asta's never-give-up anti-magic grit.",
    synopsis:
      "Born without magic in a world where magic is everything, relentless orphan Asta wields a rare anti-magic grimoire to become the Wizard King.",
  },
  {
    id: 10,
    title: "My Hero Academia",
    jp: "僕のヒーローアカデミア",
    poster: poster10,
    studio: "Bones",
    year: "2016",
    genres: ["Superhero", "Shonen"],
    galleryGenres: ["Action", "Superhero"],
    episodes: "159+ Eps",
    rating: "8.2",
    trailerId: "EPVkcwyLQQ8",
    highlight:
      "Go beyond, Plus Ultra! Iconic hero moments and emotional legacy.",
    synopsis:
      "Quirkless dreamer Izuku Midoriya inherits the legendary power One For All from All Might and enrolls at U.A. High to become the #1 Hero.",
  },
  {
    id: 11,
    title: "Tokyo Revengers",
    jp: "東京リベンジャーズ",
    poster: poster11,
    studio: "LIDENFILMS",
    year: "2021",
    genres: ["Action", "Time Travel"],
    galleryGenres: ["Action", "Sci-Fi"],
    episodes: "50 Eps",
    rating: "7.9",
    trailerId: "nYQUVwwD-H4",
    highlight:
      "High-stakes time-leap twists and fierce loyalty inside Tokyo Manji Gang.",
    synopsis:
      "Takemichi discovers he can leap 12 years into the past and infiltrates a ruthless Tokyo gang to save his middle school girlfriend.",
  },
  {
    id: 12,
    title: "Spy x Family",
    jp: "スパイファミリー",
    poster: poster12,
    studio: "Wit / CloverWorks",
    year: "2022",
    genres: ["Comedy", "Action"],
    galleryGenres: ["Comedy", "Action"],
    episodes: "37+ Eps",
    rating: "8.5",
    trailerId: "_VRxEEBa1XU",
    highlight:
      "Anya Forger's expressions, found-family warmth, and stylish Cold War espionage.",
    synopsis:
      "Master spy Twilight builds a fake family with an assassin wife and a telepathic daughter—none of them knowing the others' secrets.",
  },
  {
    id: 13,
    title: "Naruto",
    jp: "ナルト",
    poster: poster13,
    studio: "Pierrot",
    year: "2002",
    genres: ["Action", "Adventure"],
    galleryGenres: ["Action", "Adventure"],
    episodes: "220 Eps",
    rating: "8.4",
    trailerId: "-G9BqkgZXRA",
    highlight:
      "Timeless ninja bonds, Chunin Exams tension, and an iconic soundtrack.",
    synopsis:
      "Shunned for the Nine-Tailed Fox sealed within him, energetic ninja Naruto Uzumaki dreams of earning respect and becoming Hokage.",
  },
  {
    id: 14,
    title: "One Piece",
    jp: "ワンピース",
    poster: poster14,
    studio: "Toei Animation",
    year: "1999",
    genres: ["Adventure", "Fantasy"],
    galleryGenres: ["Adventure", "Fantasy"],
    episodes: "1100+ Eps",
    rating: "9.0",
    trailerId: "MCb13lbVGE0",
    highlight:
      "The grandest pirate adventure ever told—unmatched world-building and heart.",
    synopsis:
      "Rubber-powered pirate Monkey D. Luffy gathers the Straw Hat crew to sail the Grand Line in search of the legendary One Piece treasure.",
  },
];

export const STORAGE_KEY = "my_anime_journey_completed_v1";
export const CUSTOM_ANIME_STORAGE_KEY = "my_anime_journey_custom_v1";
export const REMOVED_IDS_STORAGE_KEY = "my_anime_journey_removed_v1";

export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return "";
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;
  const watchMatch = trimmed.match(/[?&]v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];
  const embedMatch = trimmed.match(/\/embed\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];
  return "";
}

export function getYouTubeWatchUrl(anime: AnimeItem) {
  return anime.trailerId
    ? `https://www.youtube.com/watch?v=${anime.trailerId}`
    : getYouTubeSearchUrl(anime);
}

export function getYouTubeSearchUrl(anime: AnimeItem) {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `${anime.title} official trailer`
  )}`;
}

export function getYouTubeEmbedUrl(anime: AnimeItem, muted = false) {
  if (!anime.trailerId) return "";
  return `https://www.youtube-nocookie.com/embed/${anime.trailerId}?autoplay=1&mute=${
    muted ? 1 : 0
  }&rel=0&playsinline=1`;
}

export function getRankLabel(count: number, total: number = ANIME_LIST.length) {
  if (total === 0) return "Rank: Dreamer";
  if (count >= total) return "Rank: Ultimate Anime Fan";
  const ratio = count / total;
  if (ratio >= 0.7) return "Rank: Shonen Master";
  if (ratio >= 0.35) return "Rank: Rising Otaku";
  if (count >= 1) return "Rank: Journey Starter";
  return "Rank: Dreamer";
}
