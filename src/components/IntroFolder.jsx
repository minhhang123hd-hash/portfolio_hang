import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "../data/site";

/**
 * Full-screen "click the folder to open my portfolio" gate.
 * Signature moment of the site — shown once per browser tab session.
 */
export default function IntroFolder({ onEnter }) {
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => onEnter(), 950);
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-900 paper-texture overflow-hidden"
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        {/* ambient blobs */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-navy-700/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 w-96 h-96 rounded-full bg-sun/10 blur-3xl" />

        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="font-script text-2xl md:text-3xl text-sand mb-6 text-center px-6"
        >
          welcome to my little world of work
        </motion.p>

        <button
          onClick={handleOpen}
          aria-label="Open portfolio"
          className="relative outline-none group"
          style={{ perspective: 1200 }}
        >
          {/* folder back */}
          <div className="relative w-[220px] h-[150px] md:w-[280px] md:h-[190px] rounded-b-2xl rounded-tr-2xl bg-sand shadow-soft">
            <div
              className="absolute -top-5 left-0 h-6 w-24 md:w-28 bg-sand rounded-t-xl"
              style={{ clipPath: "polygon(0 100%, 12% 0, 100% 0, 100% 100%)" }}
            />
            {/* label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <span className="font-display italic text-navy-900 text-lg md:text-xl leading-tight">
                {profile.displayName}
              </span>
              <span className="font-body text-[10px] md:text-xs tracking-[0.25em] uppercase text-navy-700/70 mt-1">
                Portfolio.file
              </span>
            </div>

            {/* front flap that swings open */}
            <motion.div
              className="absolute inset-x-0 bottom-0 h-[70%] rounded-b-2xl bg-navy-800 origin-bottom shadow-lg"
              animate={opening ? { rotateX: -115, y: -6 } : { rotateX: 0, y: 0 }}
              transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="absolute inset-0 flex items-end justify-center pb-3">
                <span className="text-cream/70 text-[10px] tracking-[0.3em] uppercase font-body">
                  {opening ? "opening…" : "click to open"}
                </span>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mt-6 text-sand/80 text-xs md:text-sm font-body tracking-wide uppercase group-hover:text-sun transition-colors"
            animate={{ y: [0, 4, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          >
            Tap the folder ↑
          </motion.div>
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
