import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ANIME_LIST,
  AnimeItem,
  CUSTOM_ANIME_STORAGE_KEY,
  REMOVED_IDS_STORAGE_KEY,
  STORAGE_KEY,
} from "./data/anime";
import {
  AnimeSearchResult,
  isResultInWatchlist,
  resultToAnimeItem,
} from "./services/animeSearch";
import { SakuraCanvas } from "./components/SakuraCanvas";
import { AppRoute, Shell } from "./components/Shell";
import { WatchlistView } from "./components/WatchlistView";
import { GalleryView } from "./components/GalleryView";
import { AboutView } from "./components/AboutView";
import { TrailerModal } from "./components/TrailerModal";
import { AddTargetModal } from "./components/AddTargetModal";
import { ResetModal } from "./components/ResetModal";
import { Toast, ToastAction, ToastIcon } from "./components/Toast";

function readInitialRoute(): AppRoute {
  if (typeof window === "undefined") return "watchlist";
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  if (hash === "gallery" || hash === "poster-gallery") return "gallery";
  if (hash === "about" || hash === "about-us") return "about";
  return "watchlist";
}

function loadIdSet(key: string): Set<number> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((id): id is number => Number.isInteger(id)));
    }
  } catch {
    // Sandboxed preview fallback
  }
  return new Set();
}

function saveIdSet(key: string, ids: Set<number>) {
  try {
    window.localStorage.setItem(key, JSON.stringify(Array.from(ids)));
  } catch {
    // Sandboxed preview fallback
  }
}

function loadCustomAnime(): AnimeItem[] {
  try {
    const raw = window.localStorage.getItem(CUSTOM_ANIME_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter(
        (item): item is AnimeItem =>
          item &&
          typeof item === "object" &&
          Number.isInteger(item.id) &&
          typeof item.title === "string"
      );
    }
  } catch {
    // Sandboxed preview fallback
  }
  return [];
}

function saveCustomAnime(items: AnimeItem[]) {
  try {
    window.localStorage.setItem(CUSTOM_ANIME_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Sandboxed preview fallback
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);
  const [customAnime, setCustomAnime] = useState<AnimeItem[]>(loadCustomAnime);
  const [removedIds, setRemovedIds] = useState<Set<number>>(() =>
    loadIdSet(REMOVED_IDS_STORAGE_KEY)
  );
  const [completedIds, setCompletedIds] = useState<Set<number>>(() =>
    loadIdSet(STORAGE_KEY)
  );
  const [activeTrailerId, setActiveTrailerId] = useState<number | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    icon: ToastIcon;
    action?: ToastAction;
  }>({ visible: false, message: "Updated!", icon: "sparkle" });
  const toastTimerRef = useRef<number | null>(null);

  const animeList = useMemo(
    () => [
      ...ANIME_LIST.filter((item) => !removedIds.has(item.id)),
      ...customAnime,
    ],
    [removedIds, customAnime]
  );

  // Only count completions for items currently in the watchlist
  const activeCompletedIds = useMemo(() => {
    const validIds = new Set(animeList.map((a) => a.id));
    const filtered = new Set<number>();
    completedIds.forEach((id) => {
      if (validIds.has(id)) filtered.add(id);
    });
    return filtered;
  }, [animeList, completedIds]);

  const showToast = useCallback(
    (
      message: string,
      icon: ToastIcon = "sparkle",
      action?: ToastAction,
      duration = 2600
    ) => {
      setToast({ visible: true, message, icon, action });
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false, action: undefined }));
      }, duration);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    function handleHashChange() {
      setRoute(readInitialRoute());
    }
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    if (route === "gallery") {
      document.title = "Anime Poster Gallery — My Anime Journey";
    } else if (route === "about") {
      document.title = "About Us — AirOn Creative & Tech";
    } else {
      document.title = "My Anime Journey";
    }
  }, [route]);

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const targetHash =
      nextRoute === "watchlist" ? "#watchlist" : `#${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, "", targetHash);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleToggleCompletion = useCallback(
    (id: number) => {
      const anime = animeList.find((a) => a.id === id);
      if (!anime) return;

      const validIds = new Set(animeList.map((a) => a.id));

      setCompletedIds((prev) => {
        const prevActiveCount = Array.from(prev).filter((pid) =>
          validIds.has(pid)
        ).length;
        const wasComplete =
          animeList.length > 0 && prevActiveCount === animeList.length;

        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          showToast(`Unchecked "${anime.title}"`, "undo");
        } else {
          next.add(id);
          const nextActiveCount = Array.from(next).filter((pid) =>
            validIds.has(pid)
          ).length;
          if (
            animeList.length > 0 &&
            nextActiveCount === animeList.length &&
            !wasComplete
          ) {
            setBurstKey((k) => k + 1);
            showToast(
              `All ${animeList.length} Completed! Ultimate Anime Fan!`,
              "trophy"
            );
          } else {
            showToast(`Completed "${anime.title}"!`, "check");
          }
        }
        saveIdSet(STORAGE_KEY, next);
        return next;
      });
    },
    [animeList, showToast]
  );

  const getNextId = useCallback(() => {
    const maxDefault = ANIME_LIST.reduce((m, a) => Math.max(m, a.id), 0);
    const maxCustom = customAnime.reduce((m, a) => Math.max(m, a.id), 0);
    return Math.max(maxDefault, maxCustom) + 1;
  }, [customAnime]);

  const handleAddSearchResult = useCallback(
    (result: AnimeSearchResult) => {
      const existing = isResultInWatchlist(result, animeList);
      if (existing) {
        showToast(`"${existing.title}" is already on your list.`, "sparkle");
        return;
      }

      // If it was a removed default anime, restore it instead of duplicating
      const removedDefault = ANIME_LIST.find(
        (item) =>
          removedIds.has(item.id) &&
          item.title.trim().toLowerCase() === result.title.trim().toLowerCase()
      );
      if (removedDefault) {
        setRemovedIds((prev) => {
          const next = new Set(prev);
          next.delete(removedDefault.id);
          saveIdSet(REMOVED_IDS_STORAGE_KEY, next);
          return next;
        });
        showToast(`Restored "${removedDefault.title}" to watchlist!`, "add");
        return;
      }

      const newItem = resultToAnimeItem(result, getNextId());
      setCustomAnime((prev) => {
        const next = [...prev, newItem];
        saveCustomAnime(next);
        return next;
      });
      showToast(`Added "${newItem.title}" to watchlist!`, "add");
    },
    [animeList, removedIds, getNextId, showToast]
  );

  const handleAddCustomAnime = useCallback(
    (data: Omit<AnimeItem, "id">) => {
      const newItem: AnimeItem = { ...data, id: getNextId(), isCustom: true };
      setCustomAnime((prev) => {
        const next = [...prev, newItem];
        saveCustomAnime(next);
        return next;
      });
      showToast(`Added "${newItem.title}" to watchlist!`, "add");
    },
    [getNextId, showToast]
  );

  const handleRemoveAnime = useCallback(
    (id: number) => {
      const targetIndex = animeList.findIndex((a) => a.id === id);
      if (targetIndex === -1) return;
      const target = animeList[targetIndex];
      const wasCompleted = completedIds.has(id);
      const isDefault = ANIME_LIST.some((a) => a.id === id);
      const customIndex = customAnime.findIndex((a) => a.id === id);

      if (isDefault) {
        setRemovedIds((prev) => {
          const next = new Set(prev);
          next.add(id);
          saveIdSet(REMOVED_IDS_STORAGE_KEY, next);
          return next;
        });
      } else {
        setCustomAnime((prev) => {
          const next = prev.filter((a) => a.id !== id);
          saveCustomAnime(next);
          return next;
        });
      }

      if (wasCompleted) {
        setCompletedIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          saveIdSet(STORAGE_KEY, next);
          return next;
        });
      }

      if (activeTrailerId === id) {
        setActiveTrailerId(null);
      }

      showToast(
        `Removed "${target.title}"`,
        "remove",
        {
          label: "Undo",
          onClick: () => {
            if (isDefault) {
              setRemovedIds((prev) => {
                const next = new Set(prev);
                next.delete(id);
                saveIdSet(REMOVED_IDS_STORAGE_KEY, next);
                return next;
              });
            } else {
              setCustomAnime((prev) => {
                if (prev.some((a) => a.id === target.id)) return prev;
                const next = [...prev];
                const insertAt =
                  customIndex >= 0 && customIndex <= next.length
                    ? customIndex
                    : next.length;
                next.splice(insertAt, 0, target);
                saveCustomAnime(next);
                return next;
              });
            }
            if (wasCompleted) {
              setCompletedIds((prev) => {
                const next = new Set(prev);
                next.add(id);
                saveIdSet(STORAGE_KEY, next);
                return next;
              });
            }
            showToast(`Restored "${target.title}"`, "undo");
          },
        },
        4500
      );
    },
    [animeList, completedIds, customAnime, activeTrailerId, showToast]
  );

  const handleRestoreDefaults = useCallback(() => {
    const empty = new Set<number>();
    setRemovedIds(empty);
    saveIdSet(REMOVED_IDS_STORAGE_KEY, empty);
    showToast("Default 14 anime restored!", "reset");
  }, [showToast]);

  const handleConfirmReset = useCallback(() => {
    const empty = new Set<number>();
    setCompletedIds(empty);
    saveIdSet(STORAGE_KEY, empty);
    setResetOpen(false);
    showToast("Progress reset! Ready to start fresh.", "reset");
  }, [showToast]);

  const handleOpenInWatchlist = useCallback(
    (animeId: number) => {
      navigate("watchlist");
      setActiveTrailerId(animeId);
    },
    [navigate]
  );

  return (
    <div className="min-h-screen relative overflow-x-hidden">
      <SakuraCanvas burstKey={burstKey} />

      <Shell
        activeRoute={route}
        onNavigate={navigate}
        showVerticalAccent={route === "watchlist"}
      >
        {route === "watchlist" && (
          <WatchlistView
            animeList={animeList}
            completedIds={activeCompletedIds}
            removedCount={removedIds.size}
            onToggleCompletion={handleToggleCompletion}
            onOpenTrailer={setActiveTrailerId}
            onOpenAddModal={() => setAddModalOpen(true)}
            onRemoveAnime={handleRemoveAnime}
            onRestoreDefaults={handleRestoreDefaults}
            onRequestReset={() => setResetOpen(true)}
          />
        )}

        {route === "gallery" && (
          <GalleryView
            animeList={animeList}
            onOpenInWatchlist={handleOpenInWatchlist}
            onOpenAddModal={() => setAddModalOpen(true)}
          />
        )}

        {route === "about" && (
          <AboutView onBackToWatchlist={() => navigate("watchlist")} />
        )}
      </Shell>

      <AddTargetModal
        open={addModalOpen}
        animeList={animeList}
        removedCount={removedIds.size}
        onClose={() => setAddModalOpen(false)}
        onAddSearchResult={handleAddSearchResult}
        onAddCustomAnime={handleAddCustomAnime}
        onRemoveAnime={handleRemoveAnime}
        onRestoreDefaults={handleRestoreDefaults}
      />

      <TrailerModal
        animeList={animeList}
        animeId={activeTrailerId}
        completedIds={activeCompletedIds}
        onClose={() => setActiveTrailerId(null)}
        onSelectAnime={setActiveTrailerId}
        onToggleCompletion={handleToggleCompletion}
        onRemoveAnime={handleRemoveAnime}
      />

      <ResetModal
        open={resetOpen}
        total={animeList.length}
        onCancel={() => setResetOpen(false)}
        onConfirm={handleConfirmReset}
      />

      <Toast
        visible={toast.visible}
        message={toast.message}
        icon={toast.icon}
        action={toast.action}
      />
    </div>
  );
}
