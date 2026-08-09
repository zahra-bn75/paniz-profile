import { useState } from "react";
import { useProjects } from "../Context/ProjectsContext";
import useScrollReveal from "../hooks/useScrollReveal";
import ProjectCard from "../components/ProjectCard";

function ProjectsPage() {
  const { projects } = useProjects();
  const { setRef, showProjects } = useScrollReveal();

  const [selectedFilter, setSelectedFilter] = useState("All");
  const filters = ["All", "React", "JavaScript", "Next.js"];
  const filteredProjects =
    selectedFilter === "All"
      ? projects
      : projects.filter((p) => p.category === selectedFilter);

  return (
    <section className="w-full flex flex-col justify-center items-center">
      <div className="w-full flex flex-col gap-4 justify-center items-center px-[5px] md:px-[95px] pt-[85px] md:pt-[105px] pb-[25px] border-b border-[#ffffff14]">
        <h1
          ref={setRef}
          className="text-3xl md:text-4xl lg:text-5xl font-[650] section-reveal"
        >
          <span className="text-[#ABE7B2]">My</span> Projects
        </h1>
        <p
          ref={setRef}
          className="text-center text-gray-100 text-sm md:text-base leading-relaxed section-reveal"
        >
          A collection of projects showcasing my frontend development skills
        </p>
        <div
          ref={setRef}
          className="flex md:hidden flex-col gap-2 justify-cneter text-sm items-center mt-4 section-reveal"
        >
          <button
            onClick={() => setSelectedFilter("All")}
            className={`w-full secondary-button px-8 py-1 rounded-md 
          ${selectedFilter === "All" ? "primary-button" : ""}`}
          >
            All
          </button>
          <div className="flex flex-row gap-2">
            {filters.slice(1).map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`secondary-button px-2 py-1 rounded-md
          ${selectedFilter === filter ? "primary-button" : ""}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
        <div
          ref={setRef}
          className="hidden md:flex flex-row justify-cneter text-md items-center mt-2 section-reveal"
        >
          {filters.map((filter, index) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`secondary-button px-6 py-2
              ${index === 0 ? "rounded-l-lg" : index === filters.length - 1 ? "rounded-r-lg" : ""}
              ${selectedFilter === filter ? "primary-button" : ""}
          `}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={setRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 py-[40px] px-[15px] md:px-[100px] projects-section"
      >
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            delay={(index + 1) * 200}
            showProjects={showProjects}
            showTechnologies={true}
          />
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
