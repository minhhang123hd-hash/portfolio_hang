import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { HiOutlineArrowDown, HiOutlineDocumentArrowDown, HiOutlineEnvelope } from "react-icons/hi2";
import RevealOnScroll from "../components/RevealOnScroll";
import ProjectCard from "../components/ProjectCard";
import { profile, stats, timeline, education, skills } from "../data/site";
import { projects } from "../data/projects";

export default function Home() {
  return (
    <div>
      {/* ================= HERO ================= */}
      <section className="relative pt-40 pb-24 px-6 md:px-8 overflow-hidden">
        <div className="pointer-events-none absolute top-10 right-[-120px] w-96 h-96 rounded-full bg-sand/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-[-100px] w-72 h-72 rounded-full bg-navy-100 blur-3xl" />

        <div className="max-w-6xl mx-auto relative grid md:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-script text-2xl md:text-3xl text-sun-dark mb-2"
            >
              Hello, I'm Hang Doan 👋
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] text-navy-900"
            >
              Marketing Specialist
              <br />
              <span className="italic text-navy-700">&amp; Project Leader.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 text-navy-700/80 text-base md:text-lg max-w-lg"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-navy-900 text-cream px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-navy-800 transition-colors shadow-soft"
              >
                Explore Projects <HiOutlineArrowDown />
              </a>
              <a
                href={profile.cvFile}
                download
                className="inline-flex items-center gap-2 rounded-full border-2 border-navy-900 text-navy-900 px-6 py-3 text-sm font-bold uppercase tracking-wide hover:bg-navy-900 hover:text-cream transition-colors"
              >
                Download CV <HiOutlineDocumentArrowDown />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-sun px-6 py-3 text-sm font-bold uppercase tracking-wide text-navy-900 hover:bg-sun-dark transition-colors"
              >
                Contact Me <HiOutlineEnvelope />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="aspect-[3/4] rounded-card overflow-hidden bg-navy-100 shadow-soft rotate-2">
              {/* 🖼 Upload a portrait photo to /public/images/profile/hero-portrait.jpg */}
              <img
                src={profile.heroPortrait}
                alt={profile.name}
                className="w-full h-full object-cover"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-cream border border-navy-100 rounded-2xl shadow-soft px-5 py-3 -rotate-3">
              <p className="font-script text-2xl text-navy-800">FTU '27</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= BENTO: OVERVIEW ================= */}
      <section className="px-6 md:px-8 pb-24">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll>
            <p className="font-script text-xl text-sun-dark mb-1">At a glance</p>
            <h2 className="font-display text-3xl md:text-4xl text-navy-900 mb-10">Snapshot &amp; credentials</h2>
          </RevealOnScroll>

          <div className="grid md:grid-cols-4 gap-4 md:gap-5">
            {/* Metrics box */}
            <RevealOnScroll delay={0.05} className="md:col-span-2 md:row-span-1">
              <div className="h-full rounded-card bg-navy-900 text-cream p-7 md:p-8 grid grid-cols-2 gap-6">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-3xl md:text-4xl text-sun">{s.value}</p>
                    <p className="text-navy-300 text-xs md:text-sm mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            {/* Skills box */}
            <RevealOnScroll delay={0.1} className="md:col-span-2">
              <div className="h-full rounded-card bg-sand/50 p-7 md:p-8">
                <p className="font-display text-xl text-navy-900 mb-4">Skills &amp; Tools</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {skills.core.map((s) => (
                    <span key={s} className="text-xs font-semibold uppercase tracking-wide bg-cream text-navy-800 px-3 py-1.5 rounded-full">
                      {s}
                    </span>
                  ))}
                </div>
                {Object.entries(skills.tools).map(([group, items]) => (
                  <p key={group} className="text-sm text-navy-700 mb-1">
                    <span className="font-semibold">{group}:</span> {items.join(", ")}
                  </p>
                ))}
              </div>
            </RevealOnScroll>

            {/* Timeline box */}
            <RevealOnScroll delay={0.15} className="md:col-span-2">
              <div className="h-full rounded-card border border-navy-100 p-7 md:p-8">
                <p className="font-display text-xl text-navy-900 mb-5">Experience Timeline</p>
                <ul className="space-y-4">
                  {timeline.map((t) => (
                    <li key={t.role + t.period} className="flex gap-4 text-sm">
                      <span className="w-2 h-2 mt-1.5 rounded-full bg-sun shrink-0" />
                      <div>
                        <p className="text-navy-500 text-xs">{t.period}</p>
                        <p className="text-navy-900 font-semibold">{t.role} · <span className="font-normal text-navy-700">{t.org}</span></p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>

            {/* Education box */}
            <RevealOnScroll delay={0.2} className="md:col-span-2">
              <div className="h-full rounded-card bg-navy-100 p-7 md:p-8">
                <p className="font-display text-xl text-navy-900 mb-3">Education &amp; Accolades</p>
                <p className="text-sm text-navy-800 font-semibold">{education.degree}</p>
                <p className="text-sm text-navy-700">{education.school} · GPA {education.gpa}</p>
                <p className="text-xs text-navy-500 mt-3">
                  Top courses: {education.topCourses.map((c) => `${c.name} (${c.score})`).join(" · ")}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {education.awards.map((a) => (
                    <li key={a} className="text-xs text-navy-700 flex gap-2">
                      <span className="text-sun-dark">★</span> {a}
                    </li>
                  ))}
                </ul>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ================= FEATURED PROJECTS ================= */}
      <section id="projects" className="px-6 md:px-8 pb-28 scroll-mt-24">
        <div className="max-w-6xl mx-auto">
          <RevealOnScroll className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <p className="font-script text-xl text-sun-dark mb-1">Selected work</p>
              <h2 className="font-display text-3xl md:text-4xl text-navy-900">Featured Projects</h2>
            </div>
            <Link to="/projects" className="text-navy-800 font-semibold text-sm uppercase tracking-wide border-b-2 border-sun hover:text-sun-dark transition-colors">
              View all projects →
            </Link>
          </RevealOnScroll>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {projects.map((p, i) => (
              <ProjectCard key={p.slug} project={p} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
