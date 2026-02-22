import { forwardRef } from "react";
import { FiExternalLink } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const ProjectsSection = forwardRef<HTMLElement, {}>((props, ref) => {
  const navigate = useNavigate()

  const handleButtonClick = ()=>{
    navigate("/projects")
  }
  return (
    <section
      data-section='Projects'
      className="flex flex-col gap-2 px-[100px] py-[25px] border-t border-[#ffffff14]"
      ref={ref}
    >
      <h2 className="text-2xl font-[550]">My Projects</h2>
        <ul className="flex gap-4">
          <li className="flex flex-col justify-between items-left max-w-sm bg-[rgba(51,48,48,0.53)] border-2 border-[#ffffff14] rounded-md">
            <img
              className="rounded-t-md"
              alt=""
              src="./images/1000073317.png"
            />
            <div className="flex flex-col gap-2 px-4 pb-4 pt-2">
              <span className="text-xl font-[550]">Project one</span>
              <div className="flex gap-1 text-sm">
                <button className="flex items-center gap-2 bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-l-md">
                  <FiExternalLink className="text-green-500 text-md" /> Live
                  Demo
                </button>
                <button className="bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-r-md">
                  Code
                </button>
              </div>
            </div>
          </li>
          <li className="flex flex-col justify-between items-left max-w-sm bg-[rgba(51,48,48,0.53)] border-2 border-[#ffffff14] rounded-md">
            <img
              className="rounded-t-md"
              alt=""
              src="./images/1000073317.png"
            />
            <div className="flex flex-col gap-2 px-4 pb-4 pt-2">
              <span className="text-xl font-[550]">Project two</span>
              <div className="flex gap-1 text-sm">
                <button className="flex items-center gap-2 bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-l-md">
                  <FiExternalLink className="text-green-500 text-md" /> Live
                  Demo
                </button>
                <button className="bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-r-md">
                  Code
                </button>
              </div>
            </div>
          </li>
          <li className="flex flex-col justify-between items-left max-w-sm bg-[rgba(51,48,48,0.53)] border-2 border-[#ffffff14] rounded-md">
            <img
              className="rounded-t-md"
              alt=""
              src="./images/1000073317.png"
            />
            <div className="flex flex-col gap-2 px-4 pb-4 pt-2">
              <span className="text-xl font-[550]">Project three</span>
              <div className="flex gap-1 text-sm">
                <button className="flex items-center gap-2 bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-l-md">
                  <FiExternalLink className="text-green-500 text-md" /> Live
                  Demo
                </button>
                <button className="bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-r-md">
                  Code
                </button>
              </div>
            </div>
          </li>
        </ul>
        <button onClick={handleButtonClick} className="self-center bg-gradient-to-r from-[#362a36] via-[#523552] to-[#634568] border-2 border-[#716074] rounded-md mt-2 px-6 py-1">
          See All Projects
        </button>
    </section>
  );
});

export default ProjectsSection;
