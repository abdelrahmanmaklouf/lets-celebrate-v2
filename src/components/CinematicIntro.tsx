import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

interface CinematicIntroProps {
  eventType: string;
  onContinue: () => void;
}

export default function CinematicIntro({ eventType, onContinue }: CinematicIntroProps) {
  const line1 = useRef<HTMLParagraphElement | null>(null);
  const line2 = useRef<HTMLParagraphElement | null>(null);
  const line3 = useRef<HTMLDivElement | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.set([line1.current, line2.current, line3.current], { opacity: 0, y: 26 })
        .to(line1.current, { opacity: 1, y: 0, duration: 1.1 }, 0.3)
        .to(line1.current, { opacity: 0, y: -18, duration: 0.9 }, "+=1.3")
        .to(line2.current, { opacity: 1, y: 0, duration: 1.1 }, "-=0.5")
        .to(line2.current, { opacity: 0, y: -18, duration: 0.9 }, "+=1.3")
        .to(line3.current, { opacity: 1, y: 0, duration: 1.3 }, "-=0.4")
        .call(() => setShowPrompt(true));
    });

    return () => ctx.revert();
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
    >
      <div className="relative flex h-48 w-full max-w-xl items-center justify-center">
        <p
          ref={line1}
          className="absolute font-display text-2xl italic text-ivory-dim sm:text-3xl"
        >
          فيه لحظة حلوة قربت تيجي&hellip;
        </p>
        <p
          ref={line2}
          className="absolute font-display text-2xl italic text-ivory-dim sm:text-3xl"
        >
          علشان أغلى إنسان في حياتنا&hellip;
        </p>
        <div ref={line3} className="absolute flex flex-col items-center gap-3">
          <span className="text-sm text-gold-soft">{eventType}</span>
          <h1 className="font-display text-4xl font-semibold text-gold-gradient sm:text-5xl">
            احتفالنا بيك يا جدو
          </h1>
        </div>
      </div>

      {showPrompt && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          onClick={onContinue}
          className="group mt-14 flex flex-col items-center gap-3 text-ivory-dim"
        >
          <span className="text-sm transition-colors group-hover:text-gold-light">
            دوس عشان نبدأ
          </span>
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-9 w-5 rounded-full border border-gold/40"
          >
            <motion.span
              animate={{ y: [2, 14, 2], opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mt-1.5 block h-1.5 w-1.5 rounded-full bg-gold"
            />
          </motion.span>
        </motion.button>
      )}
    </motion.div>
  );
}
