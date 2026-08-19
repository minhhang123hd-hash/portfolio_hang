import { useEffect, useRef, useState } from "react";
import { HiSpeakerWave, HiSpeakerXMark } from "react-icons/hi2";

/**
 * Video that autoplays (muted, required by browsers) once it scrolls
 * into view, and pauses when scrolled out. Click the speaker to
 * toggle sound on/off.
 */
export default function AutoPlayVideo({ src, poster, className = "", rounded = "rounded-card" }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (inView) {
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [inView]);

  return (
    <div className={`relative overflow-hidden ${rounded} ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        className="w-full h-full object-cover"
      />
      <button
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Unmute video" : "Mute video"}
        className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-navy-900/70 text-cream flex items-center justify-center backdrop-blur hover:bg-navy-900 transition-colors"
      >
        {muted ? <HiSpeakerXMark /> : <HiSpeakerWave />}
      </button>
    </div>
  );
}
