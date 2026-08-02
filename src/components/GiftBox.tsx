import { useState } from "react";
import { motion } from "framer-motion";

interface GiftBoxProps {
  onOpen: () => void;
}

export default function GiftBox({ onOpen }: GiftBoxProps) {
  const [opening, setOpening] = useState(false);

  function handleClick() {
    if (opening) return;
    setOpening(true);
    window.setTimeout(onOpen, 1500);
  }

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      exit={{ opacity: 0, transition: { duration: 0.7, ease: "easeInOut" } }}
    >
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: opening ? 0 : 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-10 font-display text-xl italic text-ivory-dim sm:text-2xl"
      >
        هدية معمولة بحب، وناطراك تفتحها
      </motion.p>

      <button
        onClick={handleClick}
        aria-label="افتح هديتك"
        className="relative cursor-pointer select-none focus:outline-none"
        style={{ perspective: 900 }}
      >
        {/* Glow burst */}
        <motion.div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/40 blur-[70px]"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={
            opening
              ? { opacity: [0, 0.9, 0], scale: [0.4, 1.6, 2.1] }
              : { opacity: 0, scale: 0.4 }
          }
          transition={{ duration: 1.4, ease: "easeOut" }}
        />

        {/* Base of box */}
        <motion.div
          className="relative h-40 w-40 rounded-lg sm:h-48 sm:w-48"
          style={{
            background: "linear-gradient(155deg, #f3ecdd 0%, #e6d6b0 65%, #d9c79c 100%)",
            boxShadow:
              "0 30px 60px -20px rgba(140,108,50,0.35), inset 0 1px 0 rgba(255,255,255,0.6)",
          }}
          animate={opening ? { scale: [1, 1.04, 0.98], y: [0, -4, 0] } : { scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          {/* vertical ribbon */}
          <div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2 bg-gradient-to-b from-gold-light via-gold to-gold-soft" />

          {/* Lid */}
          <motion.div
            className="absolute -top-7 left-1/2 h-10 w-[110%] -translate-x-1/2 rounded-md"
            style={{
              background: "linear-gradient(155deg, #ede0c2 0%, #ddc998 100%)",
              boxShadow: "0 12px 24px -10px rgba(140,108,50,0.3)",
              transformOrigin: "10% 100%",
            }}
            animate={
              opening
                ? { rotateZ: -110, x: -60, y: -70, opacity: 0 }
                : { rotateZ: 0, x: 0, y: 0, opacity: 1 }
            }
            transition={{ duration: 1, ease: "easeInOut" }}
          >
            <div className="absolute inset-x-0 top-1/2 h-6 -translate-y-1/2 bg-gradient-to-b from-gold-light via-gold to-gold-soft" />
            {/* Bow */}
            <motion.div
              className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2"
              animate={opening ? { opacity: 0, scale: 0.6 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <svg width="56" height="34" viewBox="0 0 56 34" fill="none">
                <path
                  d="M28 17c-4-10-16-14-24-9-6 4-4 14 4 15 8 1 16-2 20-6z"
                  fill="url(#bowGrad)"
                />
                <path
                  d="M28 17c4-10 16-14 24-9 6 4 4 14-4 15-8 1-16-2-20-6z"
                  fill="url(#bowGrad)"
                />
                <circle cx="28" cy="17" r="5" fill="#F0D998" />
                <defs>
                  <linearGradient id="bowGrad" x1="0" y1="0" x2="56" y2="34">
                    <stop offset="0" stopColor="#F0D998" />
                    <stop offset="1" stopColor="#CBA135" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </button>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.6 }}
        className="mt-10 text-sm text-gold-soft"
      >
        دوس على الهدية عشان تفتحها
      </motion.p>
    </motion.div>
  );
}
