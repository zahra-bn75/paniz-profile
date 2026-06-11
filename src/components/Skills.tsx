import { forwardRef, useEffect, useRef, useState } from "react";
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
    { name: "Next.js", color: "text-gray-100", icon: SiNextdotjs },
    { name: "Git", color: "text-red-500", icon: SiGit },
  ];
  const itemsRef = useRef<(HTMLElement | null)[]>([])
  const[show, setShow] = useState(false)

  const setRef = (element:HTMLElement | null)=>{
    if(element && !itemsRef.current.includes(element)){
      itemsRef.current.push(element)
    }
  }

  useEffect(()=>{
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry => {
        if(entry.isIntersecting && entry.target.classList.contains('section-title-line')){
          setShow(true)
        }

        if(entry.isIntersecting){
          entry.target.classList.add('active')
        }
      });
    })

    itemsRef.current.forEach((item,index) => {
      setTimeout(() => {
        if (item) observer.observe(item)
      }, index*400);
    });


    return ()=> observer.disconnect()
  },[])

  return (
    <section data-section='Skills' ref={ref} className="py-[15px] flex flex-col gap-4">
      <h2 ref={setRef} className="w-full flex items-center gap-4 md:gap-6 text-lg md:text-2xl font-[550] pb-2 section-reveal section-title-line">
        <span>My<span className="bg-gradient-to-r from-pink-300 to-fuchsia-500 bg-clip-text text-transparent"> Skills</span></span>
        <span className={`flex-1 h-[2px] bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-transparent shadow-[0_0_10px_rgba(220,100,255,.3)]
        origin-left duration-700 transition-transform ${show ? 'scale-x-100' : 'scale-x-0'}`}></span>
      </h2>
      <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
        {skillItems.map((item) => (
          <li ref={setRef} key={item.name}  className="flex flex-row justify-center items-center gap-2 bg-[rgba(51,48,48,0.53)] backdrop-blur-md px-2 lg:px-6 py-1 border-2 border-[#ffffff14] rounded-md shadow-[0_0_2px_rgba(220,100,255,.3)]
          transition-all duration-500 hover:-translate-y-2 hover:scale-105 hover:shadow-[0_0_15px_rgba(220,100,255,.3)] section-reveal">
            <item.icon className={`text-sm md:text-base font-[250] md:font-[500] ${item.color} shrink-0`} />
            <span className="text-sm md:text-base">{item.name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
});

export default Skills;
