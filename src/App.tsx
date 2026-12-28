import { useCallback, useEffect, useRef, useState } from "react";
import { ANIME_LIST, STORAGE_KEY } from "./data/anime";
import { SakuraCanvas } from "./components/SakuraCanvas";
import { AppRoute, Shell } from "./components/Shell";
import { WatchlistView } from "./components/WatchlistView";
import { GalleryView } from "./components/GalleryView";
import { AboutView } from "./components/AboutView";
import { TrailerModal } from "./components/TrailerModal";
import { ResetModal } from "./components/ResetModal";
import { Toast, ToastIcon } from "./components/Toast";

function readInitialRoute(): AppRoute {
  if (typeof window === "undefined") return "watchlist";
  const hash = window.location.hash.replace(/^#\/?/, "").toLowerCase();
  if (hash === "gallery" || hash === "poster-gallery") return "gallery";
  if (hash === "about" || hash === "about-us") return "about";
  return "watchlist";
}

function loadCompletedIds(): Set<number> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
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

function saveCompletedIds(ids: Set<number>) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // Sandboxed preview fallback
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(readInitialRoute);
  const [completedIds, setCompletedIds] = useState<Set<number>>(loadCompletedIds);
  const [activeTrailerId, setActiveTrailerId] = useState<number | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [toast, setToast] = useState<{
    visible: boolean;
    message: string;
    icon: ToastIcon;
  }>({ visible: false, message: "Updated!", icon: "sparkle" });
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string, icon: ToastIcon = "sparkle") => {
    setToast({ visible: true, message, icon });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2400);
  }, []);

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
      const anime = ANIME_LIST.find((a) => a.id === id);
      if (!anime) return;

      setCompletedIds((prev) => {
        const wasComplete = prev.size === ANIME_LIST.length;
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          showToast(`Unchecked "${anime.title}"`, "undo");
        } else {
          next.add(id);
          if (next.size === ANIME_LIST.length && !wasComplete) {
            setBurstKey((k) => k + 1);
            showToast("All 14 Completed! Ultimate Anime Fan!", "trophy");
          } else {
            showToast(`Completed "${anime.title}"!`, "check");
          }
        }
        saveCompletedIds(next);
        return next;
      });
    },
    [showToast]
  );

  const handleConfirmReset = useCallback(() => {
    const empty = new Set<number>();
    setCompletedIds(empty);
    saveCompletedIds(empty);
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
            completedIds={completedIds}
            onToggleCompletion={handleToggleCompletion}
            onOpenTrailer={setActiveTrailerId}
            onRequestReset={() => setResetOpen(true)}
          />
        )}

        {route === "gallery" && (
          <GalleryView onOpenInWatchlist={handleOpenInWatchlist} />
        )}

        {route === "about" && (
          <AboutView onBackToWatchlist={() => navigate("watchlist")} />
        )}
      </Shell>

      <TrailerModal
        animeId={activeTrailerId}
        completedIds={completedIds}
        onClose={() => setActiveTrailerId(null)}
        onSelectAnime={setActiveTrailerId}
        onToggleCompletion={handleToggleCompletion}
      />

      <ResetModal
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onConfirm={handleConfirmReset}
      />

      <Toast visible={toast.visible} message={toast.message} icon={toast.icon} />
    </div>
  );
}
