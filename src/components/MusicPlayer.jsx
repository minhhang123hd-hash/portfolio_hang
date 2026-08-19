import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { HiPlay, HiPause } from "react-icons/hi";

/**
 * Floating music toggle, bottom-left corner. Loops background audio.
 * 🎵 Upload your track to /public/audio/bg-music.mp3 (see ASSET_GUIDE.md)
 */
export default function MusicPlayer({ playing, setPlaying }) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.play().catch(() => setPlaying(false));
    } else {
      audioRef.current.pause();
    }
  }, [playing, setPlaying]);

  return (
    <div className="fixed bottom-5 left-5 z-50">
      <audio ref={audioRef} src="/audio/bg-music.mp3" loop preload="none" />
      <motion.button
        onClick={() => setPlaying((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="group flex items-center gap-3 bg-navy-900 text-cream rounded-full pl-2 pr-4 py-2 shadow-soft border border-navy-700"
        aria-label={playing ? "Pause music" : "Play music"}
      >
        <motion.span
          className="relative w-9 h-9 rounded-full bg-gradient-to-br from-sand to-sun flex items-center justify-center shadow-inner"
          animate={playing ? { rotate: 360 } : { rotate: 0 }}
          transition={playing ? { repeat: Infinity, ease: "linear", duration: 3 } : { duration: 0.3 }}
        >
          <span className="absolute inset-[6px] rounded-full bg-navy-900" />
          <span className="absolute w-1.5 h-1.5 rounded-full bg-sun" />
        </motion.span>
        <span className="text-xs font-semibold tracking-wide uppercase">
          {playing ? "Now Playing" : "Play Music"}
        </span>
        {playing ? <HiPause /> : <HiPlay />}
      </motion.button>
    </div>
  );
}
