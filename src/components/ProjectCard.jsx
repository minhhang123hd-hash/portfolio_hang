import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowUpRight } from "react-icons/hi2";

const ACCENTS = {
  navy: "from-navy-800 to-navy-700",
  sand: "from-sand-dark to-sand",
  sun: "from-sun-dark to-sun",
};

export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group"
    >
      <Link to={`/projects/${project.slug}`} className="block">
        <div className="relative rounded-card overflow-hidden aspect-[4/3] bg-navy-100">
          <img
            src={project.cover}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${ACCENTS[project.accent] || ACCENTS.navy} opacity-0 group-hover:opacity-25 transition-opacity duration-500`} />
          <span className="absolute top-4 left-4 bg-cream/90 backdrop-blur text-navy-900 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full">
            {project.role}
          </span>
          <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-cream flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <HiArrowUpRight className="text-navy-900" />
          </div>
        </div>

        <div className="pt-4">
          <h3 className="font-display text-xl md:text-2xl text-navy-900">{project.title}</h3>
          <p className="text-navy-500 text-sm mt-1">{project.tag}</p>
        </div>
      </Link>
    </motion.div>
  );
}
