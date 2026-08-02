import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-void"
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative flex flex-col items-center gap-6"
      >
        <div className="relative h-20 w-20">
          <div className="absolute inset-0 rounded-full border border-gold/20" />
          <motion.div
            className="absolute inset-0 rounded-full border-t border-gold"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.2, ease: "linear", repeat: Infinity }}
          />
          <motion.div
            className="absolute inset-3 rounded-full border-b border-gold-soft/70"
            animate={{ rotate: -360 }}
            transition={{ duration: 3, ease: "linear", repeat: Infinity }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg text-gold-light font-display">✦</span>
          </div>
        </div>

        <div className="text-center">
          <p className="font-display text-sm text-ivory-dim">
            لحظة من فضلك
          </p>
          <p className="mt-1 font-script text-3xl text-gold-gradient">بنجهّزلك حاجة حلوة</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
