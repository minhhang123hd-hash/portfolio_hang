import { useState } from "react";
import { motion } from "framer-motion";
import RevealOnScroll from "../components/RevealOnScroll";
import AutoPlayVideo from "../components/AutoPlayVideo";
import { visualDesign, managementSystems, videoReel } from "../data/gallery";

const TABS = [
  { id: "design", label: "Visual Design" },
  { id: "systems", label: "Management Systems" },
  { id: "reel", label: "Video Reel" },
];

export default function Gallery() {
  const [tab, setTab] = useState("design");

  return (
    <div className="pt-36 pb-28 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll className="mb-12 max-w-2xl">
          <p className="font-script text-2xl text-sun-dark mb-1">Beyond the case studies</p>
          <h1 className="font-display text-4xl md:text-5xl text-navy-900 leading-tight">
            Design &amp; Management Assets
          </h1>
          <p className="text-navy-700/80 mt-4">
            Standalone posters, print suites, video edits, and the systems behind them — Gantt charts, Kanban boards, folder structures.
          </p>
        </RevealOnScroll>

        {/* tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-semibold uppercase tracking-wide transition-colors ${
                tab === t.id ? "bg-navy-900 text-cream" : "bg-navy-100 text-navy-700 hover:bg-navy-100/70"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "design" && (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {visualDesign.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -6, rotate: i % 2 === 0 ? -1 : 1 }}
                className="rounded-card bg-white shadow-soft overflow-hidden"
              >
                <div className="aspect-[4/3] bg-navy-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                </div>
                <div className="p-5">
                  <p className="font-display text-lg text-navy-900">{item.title}</p>
                  <p className="text-xs uppercase tracking-wide text-sun-dark mt-1">{item.role}</p>
                  <p className="text-sm text-navy-700 mt-2">{item.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "systems" && (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {managementSystems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-card border border-navy-100 overflow-hidden"
              >
                <div className="aspect-[4/3] bg-navy-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => (e.currentTarget.style.display = "none")}
                  />
                </div>
                <div className="p-5">
                  <p className="font-display text-lg text-navy-900">{item.title}</p>
                  <p className="text-sm text-navy-700 mt-1">{item.note}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {tab === "reel" && (
          <div className="grid sm:grid-cols-2 gap-8">
            {videoReel.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
              >
                <AutoPlayVideo src={item.video} poster={item.poster} className="aspect-video bg-navy-100 shadow-soft" />
                <p className="font-display text-lg text-navy-900 mt-3">{item.title}</p>
                <p className="text-xs text-navy-500 mt-1">Autoplays muted as you scroll — tap the speaker for sound.</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
