import { useParams, Link, Navigate } from "react-router-dom";
import { HiOutlineArrowLeft, HiOutlinePhoto, HiOutlineFilm } from "react-icons/hi2";
import RevealOnScroll from "../components/RevealOnScroll";
import AutoPlayVideo from "../components/AutoPlayVideo";
import { getProject, projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <Navigate to="/projects" replace />;

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const next = projects[(currentIndex + 1) % projects.length];

  return (
    <div>
      {/* ================= HEADER / BANNER ================= */}
      <section className="relative pt-36 pb-16 px-6 md:px-8 bg-navy-900 text-cream overflow-hidden">
        <div className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-sun/10 blur-3xl" />
        <div className="max-w-5xl mx-auto relative">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sand text-sm font-semibold uppercase tracking-wide hover:text-sun transition-colors mb-8">
            <HiOutlineArrowLeft /> All projects
          </Link>
          <p className="font-script text-2xl text-sun mb-2">{project.role}</p>
          <h1 className="font-display text-4xl md:text-6xl leading-tight">{project.title}</h1>
          <p className="text-navy-300 mt-4 text-sm uppercase tracking-widest">{project.tag} · {project.period}</p>
        </div>
      </section>

      <div className="relative -mt-10 px-6 md:px-8">
        <div className="max-w-5xl mx-auto aspect-[16/8] rounded-card overflow-hidden shadow-soft bg-navy-100">
          {/* 🖼 case study cover — see project data for exact upload path */}
          <img
            src={project.cover}
            alt={project.title}
            className="w-full h-full object-cover"
            onError={(e) => (e.currentTarget.style.display = "none")}
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-8 py-20 space-y-24">
        {/* ================= 1. OVERVIEW ================= */}
        <RevealOnScroll className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-14">
          <span className="font-display italic text-5xl text-sand-dark leading-none">01</span>
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-navy-900 mb-6">Project Overview</h2>
            <div className="grid sm:grid-cols-3 gap-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-navy-500 mb-1">Context</p>
                <p className="text-navy-800">{project.overview.context}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-navy-500 mb-1">Audience</p>
                <p className="text-navy-800">{project.overview.audience}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-navy-500 mb-1">My Role</p>
                <p className="text-navy-800">{project.overview.role}</p>
              </div>
            </div>
          </div>
        </RevealOnScroll>

        {/* ================= 2. CHALLENGE ================= */}
        <RevealOnScroll className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-14">
          <span className="font-display italic text-5xl text-sand-dark leading-none">02</span>
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-navy-900 mb-4">The Challenge</h2>
            <p className="text-navy-800 text-lg leading-relaxed max-w-2xl">{project.challenge}</p>
          </div>
        </RevealOnScroll>

        {/* ================= 3. STRATEGY & EXECUTION ================= */}
        <RevealOnScroll className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-14">
          <span className="font-display italic text-5xl text-sand-dark leading-none">03</span>
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-navy-900 mb-6">Strategy &amp; Execution</h2>
            <div className="space-y-6">
              {project.strategy.map((s) => (
                <div key={s.heading} className="rounded-card border border-navy-100 p-6">
                  <p className="font-semibold text-navy-900 mb-1">{s.heading}</p>
                  <p className="text-navy-700">{s.body}</p>
                </div>
              ))}
            </div>

            {/* asset placeholders for this project */}
            <div className="grid sm:grid-cols-2 gap-5 mt-8">
              {project.proof.map((item) => (
                <div key={item.label} className="rounded-card bg-navy-100 aspect-video flex flex-col items-center justify-center text-navy-500 text-sm p-4 text-center gap-2">
                  {item.type === "video" ? <HiOutlineFilm className="text-2xl" /> : <HiOutlinePhoto className="text-2xl" />}
                  <span className="font-semibold text-navy-700">{item.label}</span>
                  <span className="text-xs">{item.note}</span>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* ================= 4. RESULTS & IMPACT ================= */}
        <RevealOnScroll className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-14">
          <span className="font-display italic text-5xl text-sand-dark leading-none">04</span>
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-navy-900 mb-6">Results &amp; Impact</h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {project.results.map((r) => (
                <div key={r.label} className="rounded-card bg-navy-900 text-cream p-6 text-center">
                  <p className="font-display text-3xl text-sun">{r.value}</p>
                  <p className="text-navy-300 text-xs mt-2 uppercase tracking-wide">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>

        {/* ================= 5. PROOF & LINKS ================= */}
        <RevealOnScroll className="grid md:grid-cols-[auto_1fr] gap-8 md:gap-14">
          <span className="font-display italic text-5xl text-sand-dark leading-none">05</span>
          <div>
            <h2 className="font-display text-2xl md:text-3xl text-navy-900 mb-6">Proof &amp; Links</h2>
            <p className="text-navy-700 mb-6 max-w-xl">
              Drop your video files into the project's folder under <code className="bg-navy-100 px-1.5 py-0.5 rounded">/public/videos/projects/{project.slug}/</code> — once added here, they'll autoplay muted as visitors scroll past.
            </p>
            {/* Example of how an uploaded video will render — replace src once you upload a real file */}
            <AutoPlayVideo
              src={`/videos/projects/${project.slug}/highlight.mp4`}
              poster={project.cover}
              className="aspect-video bg-navy-100"
            />
          </div>
        </RevealOnScroll>
      </div>

      {/* ================= NEXT PROJECT ================= */}
      <Link
        to={`/projects/${next.slug}`}
        className="block bg-sand/40 hover:bg-sand/60 transition-colors px-6 md:px-8 py-14 text-center"
      >
        <p className="font-script text-xl text-navy-700 mb-1">Next case study</p>
        <p className="font-display text-3xl md:text-4xl text-navy-900">{next.title} →</p>
      </Link>
    </div>
  );
}
