import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FireworksScene } from "../lib/fireworks";

interface FireworksFinaleProps {
  personName: string;
  onContinue: () => void;
}

export default function FireworksFinale({ personName, onContinue }: FireworksFinaleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let scene: FireworksScene | null = null;
    try {
      scene = new FireworksScene(canvas, container);
      scene.start();
    } catch {
      // WebGL unavailable — the scene simply won't render; UI still works.
    }

    const timer = window.setTimeout(() => setShowPrompt(true), 3600);

    return () => {
      scene?.dispose();
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden px-6 text-center"
      exit={{ opacity: 0, transition: { duration: 0.9, ease: "easeInOut" } }}
    >
      <div ref={containerRef} className="absolute inset-0">
        <canvas ref={canvasRef} className="h-full w-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-sm text-gold-soft"
        >
          تمنّى أمنية يا {personName}
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-4 font-display text-3xl font-semibold text-gold-gradient sm:text-4xl md:text-5xl"
        >
          الدنيا كلها فرحانة بيك يا {personName}
        </motion.h2>

        {showPrompt && (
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
      </div>
    </motion.div>
  );
}
