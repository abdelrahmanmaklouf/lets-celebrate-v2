import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface NameRevealProps {
  personName: string;
  eventType: string;
  onContinue: () => void;
}

export default function NameReveal({ personName, eventType, onContinue }: NameRevealProps) {
  const [showContinue, setShowContinue] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowContinue(true), 2400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
    >
      <motion.span
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-sm text-gold-soft"
      >
        بمناسبة {eventType}
      </motion.span>

      <motion.h1
        initial={{ opacity: 0, scale: 0.85, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.3, delay: 0.4, ease: "easeOut" }}
        className="relative mt-4 font-script text-7xl text-gold-gradient sm:text-8xl md:text-9xl"
      >
        {personName}
        <motion.span
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 1.3, ease: "easeOut" }}
          className="absolute -bottom-2 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold to-transparent"
        />
      </motion.h1>

      {showContinue && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          onClick={onContinue}
          className="mt-14 rounded-full border border-gold/40 px-8 py-3 text-sm text-gold-soft transition-colors hover:bg-gold/10"
        >
          يلا بينا نكمل
        </motion.button>
      )}
    </motion.div>
  );
}
