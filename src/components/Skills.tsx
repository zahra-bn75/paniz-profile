import { forwardRef } from "react";
import {
  SiCss3,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiReact,
} from "react-icons/si";

const Skills = forwardRef<HTMLElement, {}>((props, ref) => {
  const skillItems = [
    { name: "HTML", color: "text-orange-500", icon: SiHtml5 },
    { name: "CSS", color: "text-blue-500", icon: SiCss3 },
    { name: "JavaScript", color: "text-yellow-400", icon: SiJavascript },
    { name: "React", color: "text-cyan-400", icon: SiReact },
    { name: "Next.js", color: "text-black", icon: SiNextdotjs },
    { name: "Git", color: "text-red-500", icon: SiGit },
  ];
  return (
    <section data-section='Skills' ref={ref} className="py-[15px] flex flex-col gap-4">
      <h2 className="text-2xl font-[550]">My Skills</h2>
      <ul className="flex flex-row gap-4">
        {skillItems.map((item) => (
          <li className="flex flex-row items-center gap-2 bg-[rgba(51,48,48,0.53)] px-6 py-1 border-2 border-[#ffffff14] rounded-md">
            <item.icon className={item.color} />
            <span>{item.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
});

export default Skills;
