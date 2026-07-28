import React from "react";
import { FiExternalLink } from "react-icons/fi";

function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "Project one",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 2,
      title: "Project two",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 3,
      title: "Project Three",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 4,
      title: "Project four",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 5,
      title: "Project five",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
    {
      id: 6,
      title: "Project six",
      description:
        "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatum, cum.",
      image: "./images/1000073317.png",
      demo: "https://example.com",
      github: "https://example.com",
    },
  ];

  return (
    <section className="w-full flex flex-col justify-center items-center">
      <div className="w-full flex flex-col gap-4 justify-center items-center px-[95px] pt-[105px] pb-[25px] border-b border-[#ffffff14]">
        <h1 className="text-5xl font-[650]">
          <span className="text-[#ABE7B2]">My</span> Projects
        </h1>
        <p className="text-center text-gray-100 text-base leading-relaxed ">
          A collection of projects showcasing my frontend development skills
        </p>
        <div className="flex flex-row justify-cneter text-md items-center mt-2">
          <button className="bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-l-lg">
            All
          </button>
          <button className="bg-[rgba(54,54,70,0.51)] px-5 md:px-6 py-1 md:py-2 border-2 border-[#ffffff14]">
            React
          </button>
          <button className="bg-[rgba(54,54,70,0.51)] px-5 md:px-6 py-1 md:py-2 border-2 border-[#ffffff14]">
            JavaScript
          </button>
          <button className="bg-[rgba(54,54,70,0.51)] px-5 md:px-6 py-1 md:py-2 border-2 border-[#ffffff14] rounded-r-lg">
            Next.js
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 py-[40px] px-[100px]">
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="flex-1 max-w-sm min-w-0 shrink-0 relative flex flex-col justify-between items-start bg-slate-900/60 
                              backdrop-blur-md px-4 py-4 border-2 border-violet-500/20 border-t-0 rounded-xl shadow-[0_0_10px_rgba(139,92,246,.15)]
                              transition-transform duration-500 hover:scale-105"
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
              <div className="flex flex-col gap-2 pt-2">
                <h5 className="text-lg md:text-xl font-[550]">
                  {project.title}
                </h5>
                <p className="text-gray-100 text-sm font-[250] md:text-base leading-relaxed">
                  {project.description}
                </p>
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
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ProjectsPage;
