import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface TypewriterMessageProps {
  message: string;
  onContinue: () => void;
}

export default function TypewriterMessage({ message, onContinue }: TypewriterMessageProps) {
  const [visibleChars, setVisibleChars] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (visibleChars >= message.length) {
      setDone(true);
      return;
    }
    const speed = 26;
    const timer = window.setTimeout(() => {
      setVisibleChars((c) => c + 1);
    }, speed);
    return () => window.clearTimeout(timer);
  }, [visibleChars, message.length]);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
    >
      <span className="mb-8 text-sm text-gold-soft">كلمتين من القلب</span>

      <p className="max-w-2xl whitespace-pre-line font-display text-xl italic leading-relaxed text-ivory sm:text-2xl md:text-3xl">
        {message.slice(0, visibleChars)}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, repeatType: "reverse" }}
          className="ms-0.5 inline-block h-[1em] w-[2px] translate-y-1 bg-gold-light align-middle"
        />
      </p>

      {done && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          onClick={onContinue}
          className="mt-14 rounded-full border border-gold/40 px-8 py-3 text-sm text-gold-soft transition-colors hover:bg-gold/10"
        >
          كمل
        </motion.button>
      )}
    </motion.div>
  );
}
