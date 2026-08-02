import { useState } from "react";
import { motion } from "framer-motion";
import type { SlotStyle } from "../lib/layouts";

interface PhotoFrameProps {
  src: string;
  style: SlotStyle;
  index: number;
  onError?: () => void;
}

/** Used before the image's real dimensions are known, so the frame has a
 * sensible starting shape and doesn't pop from nothing. */
const DEFAULT_ASPECT_RATIO = 4 / 3;

export default function PhotoFrame({ src, style, index, onError }: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);
  const [aspectRatio, setAspectRatio] = useState(DEFAULT_ASPECT_RATIO);
  const floatDelay = index * 0.4;

  if (failed) return null;

  return (
    <motion.div
      className="absolute"
      style={{
        top: style.top,
        left: style.left,
        width: style.width,
        height: style.height,
        zIndex: style.z,
      }}
      initial={{ opacity: 0, scale: 0.85, rotate: style.rotate - 6, filter: "blur(14px)" }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: style.rotate,
        filter: "blur(0px)",
        y: [0, -10, 0],
      }}
      exit={{ opacity: 0, scale: 0.9, filter: "blur(10px)", transition: { duration: 0.6 } }}
      transition={{
        opacity: { duration: 0.9, delay: index * 0.12, ease: "easeOut" },
        scale: { duration: 0.9, delay: index * 0.12, ease: "easeOut" },
        filter: { duration: 0.9, delay: index * 0.12, ease: "easeOut" },
        rotate: { duration: 0.9, delay: index * 0.12, ease: "easeOut" },
        y: {
          duration: 5 + (index % 3),
          repeat: Infinity,
          ease: "easeInOut",
          delay: floatDelay,
        },
      }}
    >
      {/* Bounding area for this slot — centers the frame, which sizes itself
          to the photo's own aspect ratio so nothing is ever cropped. */}
      <div className="flex h-full w-full items-center justify-center">
        <motion.div
          layout
          className="relative max-h-full max-w-full"
          style={{ aspectRatio }}
          transition={{ layout: { duration: 0.5, ease: "easeOut" } }}
        >
          {/* Volumetric glow */}
          <div
            className="absolute -inset-4 -z-10 rounded-[2rem] opacity-70 blur-2xl"
            style={{
              background:
                "radial-gradient(circle at 50% 40%, rgba(203,161,53,0.35), rgba(227,183,176,0.12) 55%, transparent 75%)",
            }}
          />

          {/* Gold frame border */}
          <div
            className="relative h-full w-full rounded-2xl p-[3px] shadow-[0_25px_55px_-18px_rgba(140,108,50,0.45)]"
            style={{
              background:
                "linear-gradient(135deg, #ead9a0 0%, #c9a15c 35%, #8a6a1f 60%, #ead9a0 100%)",
            }}
          >
            <div className="relative h-full w-full overflow-hidden rounded-[0.9rem] bg-plum">
              <img
                src={src}
                alt=""
                loading="lazy"
                onLoad={(e) => {
                  const img = e.currentTarget;
                  if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                    setAspectRatio(img.naturalWidth / img.naturalHeight);
                  }
                }}
                onError={() => {
                  setFailed(true);
                  onError?.();
                }}
                className="h-full w-full object-contain"
                draggable={false}
              />
              {/* Glass reflection */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(115deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.05) 22%, rgba(255,255,255,0) 40%, rgba(255,255,255,0.08) 75%, rgba(255,255,255,0) 100%)",
                }}
              />
              <div className="pointer-events-none absolute inset-0 rounded-[0.9rem] ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
