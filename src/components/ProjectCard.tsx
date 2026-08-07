import type { Project } from "../types/project";
import { FiExternalLink } from "react-icons/fi";

type ProjectCardProps = {
  project: Project;
  delay: number;
  showProjects: boolean;
  showTechnologies: boolean;
};

const ProjectCard = ({
  project,
  delay,
  showProjects,
  showTechnologies,
}: ProjectCardProps) => {
  const getTechnologyColor = (technology: string) => {
    switch (technology) {
      case "React":
        return "bg-sky-500/15 text-sky-400 border-sky-500/30";
      case "Next.js":
        return "bg-white/10 text-white border-white/20";
      case "JavaScript":
        return "bg-yellow-500/15 text-yellow-300 border-yellow-300";
      case "TypeScript":
        return "bg-blue-600/15 text-blue-400 border-blue-600/30";
      case "Tailwind CSS":
        return "bg-cyan-500/15 text-cyan-400 border-cyan-500/30";
      case "CSS":
        return "bg-blue-500/15 text-blue-300 border-blue-500/30";
      case "HTML":
        return "bg-orange-500/15 text-orange-400 border-orange-500/30";
      case "Git":
        return "bg-orange-600/15 text-orange-400 border-orange-600/30";
      case "Bootstrap":
        return "bg-violet-600/15 text-violet-300 border-violet-600/30";
      default:
        return "bg-gray-700 text-gray-200 border-gray-600";
    }
  };

  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={`flex-1 max-w-sm min-w-0 shrink-0 relative flex flex-col justify-between items-start bg-slate-900/60 
                              backdrop-blur-md px-4 py-4 border-2 border-violet-500/20 border-t-0 rounded-xl shadow-[0_0_10px_rgba(139,92,246,.15)]
                              transition-transform duration-500 hover:scale-105 project-card ${showProjects ? "project-card-active" : ""}`}
    >
      <div
        className="w-[95%] h-[2px] absolute overflow-hidden top-0 left-1 bg-gradient-to-r from-fuchsia-500 via-[#8b5cf6] to-transparent rounded-2xl z-50
                          shadow-[0_0_10px_rgba(220,100,255,.3)]"
      ></div>
      <article className="h-full flex flex-col">
        <img
          className="border-2 border-[#8b5cf6] border-b-0 shadow-[0_0_20px_rgba(139,92,246,.15)] rounded-xl"
          alt=""
          src={project.image}
        />
        <div className="h-full flex flex-col justify-between pt-2">
          <div className="flex flex-col gap-2">
            <h5 className="text-lg md:text-xl font-[550]">{project.title}</h5>
            <p className="text-gray-100 text-sm font-[250] md:text-base leading-relaxed">
              {project.description}
            </p>
          </div>
          <div className="flex flex-col gap-3 mt-6">
            {showTechnologies && (
              <div className="flex flex-wrap justify-start gap-1 items-start">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className={`text-sm p-2 border rounded-md ${getTechnologyColor(technology)}`}
                  >
                    {technology}
                  </span>
                ))}
              </div>
            )}
            <div className="flex items-center gap-1">
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="flex justify-start items-center bg-emerald-950/50 text-xs md:text-sm px-2 md:px-6 py-2 border border-emerald-400/70 rounded-l-lg
                                shadow-[0_0_15px_rgba(16,185,129,.15)] transition-transform duration-500 shrink-0 hover:shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:scale-105 hover:-translate-y-2"
              >
                Live Demo
                <FiExternalLink className="text-green-500 shrink-0" />
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-900/70 text-sm md:text-md text-end px-6 py-2 border border-white/15 rounded-r-lg transition-transform duration-500 hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:scale-105"
              >
                Code
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
};

export default ProjectCard;
