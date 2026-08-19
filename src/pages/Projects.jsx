import RevealOnScroll from "../components/RevealOnScroll";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <div className="pt-36 pb-28 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <RevealOnScroll className="mb-14 max-w-2xl">
          <p className="font-script text-2xl text-sun-dark mb-1">Case studies</p>
          <h1 className="font-display text-4xl md:text-5xl text-navy-900 leading-tight">
            Projects, from brief to results.
          </h1>
          <p className="text-navy-700/80 mt-4">
            Each project below opens into a full case study — context, challenge, execution and the numbers behind it.
          </p>
        </RevealOnScroll>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
