import { useState } from "react";
import { motion } from "framer-motion";

interface ReplayShareProps {
  personName: string;
  eventType: string;
  onReplay: () => void;
}

export default function ReplayShare({ personName, eventType, onReplay }: ReplayShareProps) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const shareData = {
      title: `احتفال ${eventType} لـ ${personName}`,
      text: `احتفال سينمائي خاص اتعمل بكل الحب لـ ${personName}. تعالوا نشوفه مع بعض!`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or share failed — fall back to clipboard.
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable — silently ignore, link remains visible in the address bar.
    }
  }

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <span className="text-sm text-gold-soft">الاحتفال</span>
      <h2 className="mt-4 font-script text-4xl text-gold-gradient sm:text-5xl md:text-6xl">
        ربنا يخليك لينا يا جدو ❤️
      </h2>
      <p className="mt-5 max-w-md font-display text-base italic text-ivory-dim sm:text-lg">
        من كل قلوبنا ليك
      </p>

      <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row">
        <button
          onClick={onReplay}
          className="rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-soft px-8 py-3 text-sm font-medium text-ivory shadow-[0_10px_30px_-8px_rgba(184,147,74,0.5)] transition-transform hover:scale-105"
        >
          نعيدها تاني
        </button>
        <button
          onClick={handleShare}
          className="rounded-full border border-gold/40 px-8 py-3 text-sm text-gold-soft transition-colors hover:bg-gold/10"
        >
          {copied ? "اتنسخ الرابط" : "مشاركة"}
        </button>
      </div>
    </motion.div>
  );
}
