import { lazy, Suspense, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AmbientBackground from "./components/AmbientBackground";
import LoadingScreen from "./components/LoadingScreen";
import CinematicIntro from "./components/CinematicIntro";
import GiftBox from "./components/GiftBox";
import NameReveal from "./components/NameReveal";
import PhotoSlideshow from "./components/PhotoSlideshow";
import VideoSection from "./components/VideoSection";
import TypewriterMessage from "./components/TypewriterMessage";
import ReplayShare from "./components/ReplayShare";
import { loadCelebrationData, type CelebrationData } from "./data/celebration";
import { useBackgroundAudio } from "./hooks/useBackgroundAudio";
import { burstConfetti } from "./lib/confetti";

const FireworksFinale = lazy(() => import("./components/FireworksFinale"));

type Stage =
  | "loading"
  | "intro"
  | "gift"
  | "reveal"
  | "slideshow"
  | "videos"
  | "message"
  | "finale"
  | "end";

export default function App() {
  const [stage, setStage] = useState<Stage>("loading");
  const [data, setData] = useState<CelebrationData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const audio = useBackgroundAudio(data?.music ?? "");

  useEffect(() => {
    let cancelled = false;
    const minLoadingTime = new Promise((resolve) => setTimeout(resolve, 1400));

    Promise.all([loadCelebrationData(), minLoadingTime])
      .then(([celebration]) => {
        if (cancelled) return;
        setData(celebration);
        setStage("intro");
      })
      .catch(() => {
        if (cancelled) return;
        setError("معلش، مقدرناش نفتح الاحتفال. جرب تحدّث الصفحة تاني.");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  function handleGiftOpen() {
    void audio.play();
    burstConfetti();
    window.setTimeout(() => setStage("reveal"), 200);
  }

  function handleReplay() {
    setStage("intro");
  }

  // After the photo slideshow: if there are videos, show them next;
  // otherwise skip straight to the message, automatically.
  function handleSlideshowComplete() {
    if (data?.videos && data.videos.length > 0) {
      setStage("videos");
    } else {
      setStage("message");
    }
  }

  if (error) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-void px-6 text-center">
        <p className="font-display text-lg text-ivory-dim">{error}</p>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen w-full">
      <AmbientBackground />

      {audio.isPlaying && (
        <button
          onClick={audio.toggleMute}
          aria-label={audio.isMuted ? "تشغيل الصوت" : "كتم الصوت"}
          className="fixed end-5 top-5 z-50 flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 bg-void/40 text-gold-soft backdrop-blur-sm transition-colors hover:border-gold/60"
        >
          {audio.isMuted ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 9v6h4l5 5V4L8 9H4z" fill="currentColor" />
              <path d="M16 8l5 8M21 8l-5 8" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M4 9v6h4l5 5V4L8 9H4z" fill="currentColor" />
              <path
                d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      )}

      <AnimatePresence mode="wait">
        {stage === "loading" && <LoadingScreen key="loading" />}

        {stage === "intro" && data && (
          <CinematicIntro
            key="intro"
            eventType={data.eventType}
            onContinue={() => setStage("gift")}
          />
        )}

        {stage === "gift" && data && (
          <GiftBox key="gift" onOpen={handleGiftOpen} />
        )}

        {stage === "reveal" && data && (
          <NameReveal
            key="reveal"
            personName={data.personName}
            eventType={data.eventType}
            onContinue={() => setStage("slideshow")}
          />
        )}

        {stage === "slideshow" && data && (
          <PhotoSlideshow
            key="slideshow"
            photos={data.photos}
            onComplete={handleSlideshowComplete}
          />
        )}

        {stage === "videos" && data && data.videos && data.videos.length > 0 && (
          <VideoSection
            key="videos"
            videos={data.videos}
            onComplete={() => setStage("message")}
          />
        )}

        {stage === "message" && data && (
          <TypewriterMessage
            key="message"
            message={data.message}
            onContinue={() => setStage("finale")}
          />
        )}

        {stage === "finale" && data && (
          <Suspense
            key="finale"
            fallback={
              <motion.div className="fixed inset-0 z-40 flex items-center justify-center">
                <span className="text-sm text-gold-soft">بنولّع السما&hellip;</span>
              </motion.div>
            }
          >
            <FireworksFinale
              personName={data.personName}
              onContinue={() => setStage("end")}
            />
          </Suspense>
        )}

        {stage === "end" && data && (
          <ReplayShare
            key="end"
            personName={data.personName}
            eventType={data.eventType}
            onReplay={handleReplay}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
