import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface VideoSectionProps {
  videos: string[];
  onComplete: () => void;
}

/**
 * Mirrors the premium framing language of the photo slideshow (gold/glass
 * frame, soft shadow, rounded corners) for a single large video at a time.
 * If `videos` is empty, App.tsx never mounts this component at all — the
 * whole section is skipped automatically.
 */
export default function VideoSection({ videos, onComplete }: VideoSectionProps) {
  const [index, setIndex] = useState(0);
  const [failedVideos, setFailedVideos] = useState<Set<string>>(new Set());

  const playableVideos = videos.filter((v) => !failedVideos.has(v));
  const current = playableVideos[Math.min(index, playableVideos.length - 1)];

  useEffect(() => {
    if (playableVideos.length === 0) {
      onComplete();
    }
  }, [playableVideos.length, onComplete]);

  function handleVideoError(src: string) {
    setFailedVideos((prev) => new Set(prev).add(src));
  }

  function handleEnded() {
    if (index >= playableVideos.length - 1) {
      onComplete();
    } else {
      setIndex((i) => i + 1);
    }
  }

  if (playableVideos.length === 0) return null;

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-4"
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
    >
      <div className="mb-6 text-center">
        <span className="text-sm text-gold-soft">لحظات بتتحرك، وذكريات بتفضل</span>
      </div>

      <div className="relative flex h-[70vh] w-[92vw] max-w-3xl items-center justify-center sm:h-[74vh] sm:w-[75vw]">
        <AnimatePresence mode="wait">
          {current && (
            <motion.div
              key={current}
              className="relative max-h-full max-w-full"
              initial={{ opacity: 0, scale: 1.06, filter: "blur(14px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, scale: 0.95, filter: "blur(14px)" }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            >
              {/* Volumetric glow */}
              <div
                className="absolute -inset-6 -z-10 rounded-[2.5rem] opacity-70 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle at 50% 40%, rgba(184,147,74,0.35), rgba(201,160,141,0.14) 55%, transparent 75%)",
                }}
              />

              {/* Gold frame border */}
              <div
                className="relative rounded-2xl p-[3px] shadow-[0_25px_55px_-18px_rgba(140,108,50,0.45)]"
                style={{
                  background:
                    "linear-gradient(135deg, #ead9a0 0%, #c9a15c 35%, #8a6a1f 60%, #ead9a0 100%)",
                }}
              >
                <div className="relative overflow-hidden rounded-[0.9rem] bg-plum">
                  <video
                    src={current}
                    controls
                    playsInline
                    autoPlay
                    onEnded={handleEnded}
                    onError={() => handleVideoError(current)}
                    className="max-h-[68vh] max-w-[88vw] sm:max-h-[70vh] sm:max-w-[73vw]"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-[0.9rem] ring-1 ring-inset ring-white/20" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {playableVideos.length > 1 && (
        <div className="mt-8 flex items-center gap-2">
          {playableVideos.map((v, i) => (
            <span
              key={v}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index ? "w-6 bg-gold" : "w-1.5 bg-gold/25"
              }`}
            />
          ))}
        </div>
      )}

      <button
        onClick={onComplete}
        className="absolute end-6 top-6 rounded-full border border-gold/30 px-4 py-2 text-xs text-ivory-dim transition-colors hover:border-gold/60 hover:text-gold-light"
      >
        تخطي
      </button>
    </motion.div>
  );
}
