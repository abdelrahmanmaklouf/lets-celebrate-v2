import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { shuffle, chunk } from "../lib/array";
import { ALL_LAYOUTS, getSlotStyles, type LayoutName } from "../lib/layouts";
import PhotoFrame from "./PhotoFrame";

interface PhotoSlideshowProps {
  photos: string[];
  onComplete: () => void;
}

interface Group {
  id: string;
  layout: LayoutName;
  photos: string[];
}

const GROUP_DURATION_MS = 5200;

function buildGroups(photos: string[]): Group[] {
  const shuffled = shuffle(photos);
  const chunks = chunk(shuffled, shuffled.length > 6 ? 3 : Math.min(3, shuffled.length));
  const layoutOrder = shuffle(ALL_LAYOUTS);

  return chunks.map((photosInGroup, i) => ({
    id: `group-${i}-${photosInGroup[0]}`,
    layout: layoutOrder[i % layoutOrder.length],
    photos: photosInGroup,
  }));
}

export default function PhotoSlideshow({ photos, onComplete }: PhotoSlideshowProps) {
  // Groups are shuffled once per mount so a broken image later on doesn't
  // reshuffle or restart the whole composition — it just quietly disappears.
  const groups = useMemo(() => buildGroups(photos), [photos]);
  const [groupIndex, setGroupIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  // Auto-advance through groups.
  useEffect(() => {
    if (paused) return;
    if (groupIndex >= groups.length) return;

    const timer = window.setTimeout(() => {
      if (groupIndex === groups.length - 1) {
        onComplete();
      } else {
        setGroupIndex((i) => i + 1);
      }
    }, GROUP_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [groupIndex, groups.length, paused, onComplete]);

  // Desktop mouse parallax.
  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    function handleMove(e: MouseEvent) {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setParallax({ x: nx * 10, y: ny * 8 });
    }
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  const currentGroup = groups[Math.min(groupIndex, groups.length - 1)];
  const slotStyles = currentGroup ? getSlotStyles(currentGroup.layout, currentGroup.photos.length) : [];

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-4"
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
      onClick={() => setPaused((p) => !p)}
    >
      <div className="mb-6 text-center">
        <span className="text-sm text-gold-soft">لحظات محفورة في القلب</span>
      </div>

      <div
        ref={containerRef}
        className="relative h-[72vh] w-[92vw] max-w-4xl sm:h-[76vh] sm:w-[80vw]"
        style={{ perspective: 1200 }}
      >
        <motion.div
          className="relative h-full w-full"
          animate={{ x: parallax.x, y: parallax.y }}
          transition={{ type: "spring", stiffness: 40, damping: 20 }}
        >
          <AnimatePresence mode="wait">
            {currentGroup && (
              <motion.div
                key={currentGroup.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.08, filter: "blur(16px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.94, filter: "blur(16px)" }}
                transition={{ duration: 0.9, ease: "easeInOut" }}
              >
                {currentGroup.photos.map((src, i) => (
                  <PhotoFrame
                    key={src}
                    src={src}
                    index={i}
                    style={slotStyles[i] ?? slotStyles[slotStyles.length - 1]}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Progress dots */}
      <div className="mt-8 flex items-center gap-2">
        {groups.map((g, i) => (
          <span
            key={g.id}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === groupIndex ? "w-6 bg-gold" : "w-1.5 bg-gold/25"
            }`}
          />
        ))}
      </div>

      <p className="mt-4 text-xs text-ivory-dim/70">
        {paused ? "الوضع متوقف — دوس عشان يكمل" : "دوس عشان يوقف"}
      </p>

      <button
        onClick={(e) => {
          e.stopPropagation();
          onComplete();
        }}
        className="absolute end-6 top-6 rounded-full border border-gold/30 px-4 py-2 text-xs text-ivory-dim transition-colors hover:border-gold/60 hover:text-gold-light"
      >
        تخطي
      </button>
    </motion.div>
  );
}
