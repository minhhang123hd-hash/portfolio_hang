// ============================================================
// FEATURED PROJECTS — these power both the Projects grid and
// each Case Study detail page (/projects/:slug).
//
// 🖼 cover / gallery images  → put files in /public/images/projects/<slug>/
// 🎬 video                   → put files in /public/videos/projects/<slug>/
// Just drop files in with the names referenced below (or update
// the paths here to match whatever you upload).
// ============================================================

export const projects = [
  {
    slug: "sky-pacific-education",
    title: "Sky Pacific Education",
    role: "Marketing Lead",
    tag: "IMC Campaign · B2C Lead Generation",
    period: "Feb 2026 – Jun 2026",
    cover: "/images/projects/sky-pacific/cover.jpg", // 🖼
    accent: "sun",
    overview: {
      context: "6-month IMC campaign for a B2C education brand — content across TikTok & Facebook.",
      audience: "Parents & students evaluating enrollment.",
      role: "Marketing Lead, directing a team of 10.",
    },
    challenge:
      "Own the full workload — from workflow design to client-facing reporting — while keeping a 6-month always-on calendar performing.",
    strategy: [
      {
        heading: "Management & Flow",
        body: "Built task-assignment workflow, ran stand-ups, owned deadline negotiation across 10 members.",
      },
      {
        heading: "Client Alignment",
        body: "Sole point of contact with Sky Pacific — translated business goals into content briefs, signed off on final output.",
      },
      {
        heading: "Research & Measurement",
        body: "Market analysis to steer TikTok/Facebook content direction and track performance weekly.",
      },
    ],
    results: [
      { value: "68,920", label: "Views generated" },
      { value: "46", label: "Qualified leads" },
      { value: "10", label: "Team members managed" },
    ],
    proof: [
      { label: "TikTok / Facebook", type: "video", note: "🎬 upload campaign reels to /public/videos/projects/sky-pacific/" },
      { label: "Campaign gallery", type: "image", note: "🖼 upload creatives to /public/images/projects/sky-pacific/" },
    ],
  },
  {
    slug: "sac-cham-mau-viet",
    title: 'Workshop "Sắc – Chạm Màu Việt"',
    role: "Project Leader",
    tag: "End-to-End Leadership · Event & Trade",
    period: "Jan 2026 – Feb 2026",
    cover: "/images/projects/sac-cham/cover.jpg", // 🖼
    accent: "sand",
    overview: {
      context: "A traditional-culture-inspired workshop, built from concept to live event in 3 weeks.",
      audience: "Students & young professionals interested in Vietnamese heritage craft.",
      role: "Project Leader, end-to-end — 29 members across 3 divisions (Event, Communication, External Relations).",
    },
    challenge:
      "Compress a full event lifecycle — concept, production, sales, run-of-show — into a 3-week sprint without losing creative quality.",
    strategy: [
      {
        heading: "Management & Flow",
        body: "Owned Gantt chart & timeline coordinating 3 divisions and 29 people toward one launch date.",
      },
      {
        heading: "Creative & Visual Assets",
        body: "Directed and designed the full print suite — brochure, leaflet, invitation, POSM.",
      },
      {
        heading: "Cross-functional Alignment",
        body: "Directed promotional content end-to-end and coordinated live on event day.",
      },
    ],
    results: [
      { value: "38/38", label: "Tickets sold out" },
      { value: "2.24M₫", label: "Revenue" },
      { value: "3 weeks", label: "Concept to launch" },
    ],
    proof: [
      { label: "Event recap video", type: "video", note: "🎬 upload to /public/videos/projects/sac-cham/" },
      { label: "Print suite — brochure, leaflet, POSM", type: "image", note: "🖼 upload to /public/images/projects/sac-cham/" },
    ],
  },
  {
    slug: "tedxftu-hanoi-2025",
    title: "TEDxFTU Hanoi 2025",
    role: "Lead, Multimedia & Event",
    tag: "Event & Multimedia Management · Brand Guidelines",
    period: "Jun 2025 – Oct 2025",
    cover: "/images/projects/tedxftu/cover.jpg", // 🖼
    accent: "navy",
    overview: {
      context: "Independently organized TEDx event, run under TEDx's global brand standards.",
      audience: "Ideas-driven students & young creatives across Hanoi.",
      role: "Lead, Multimedia — resourcing, timeline & channel strategy for the multimedia team.",
    },
    challenge:
      "Grow two channels from near-zero and keep every asset compliant with strict TEDx global brand guidelines.",
    strategy: [
      {
        heading: "Management & Flow",
        body: "Planned Threads/TikTok channel growth, balanced workload, controlled production timeline.",
      },
      {
        heading: "Creative & Visual Assets",
        body: "Quality-checked every asset for TEDx brand-guideline consistency across teams.",
      },
      {
        heading: "Cross-functional Alignment",
        body: "Bridged Multimedia, Event & Curation teams to keep messaging consistent.",
      },
    ],
    results: [
      { value: "+225%", label: "TikTok follower growth (982 → 3,192)" },
      { value: "153.9K", label: "Highest single video views" },
      { value: "230", label: "Tickets sold out" },
    ],
    proof: [
      { label: "Top-performing TikTok video", type: "video", note: "🎬 upload to /public/videos/projects/tedxftu/" },
      { label: "Brand guideline gallery", type: "image", note: "🖼 upload to /public/images/projects/tedxftu/" },
    ],
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
