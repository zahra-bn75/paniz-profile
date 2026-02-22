import { forwardRef } from "react"

const Hero = forwardRef<HTMLElement, {}>((props,ref) =>{
  return (
    <section data-section='Home' ref={ref} className="flex flex-col gap-2 bg-[radial-gradient(circle_at_top_right,_rgba(255,0,136,0.25),_rgba(121,159,255,0.25),_rgba(98,83,119,0.25),_transparent_60%)] pl-[95px] py-[55px] backdrop-blur-lg border-b border-[#ffffff14]">
        <h1 className="text-5xl font-[650]">
            <span className="text-[#ABE7B2]">Hi, </span><span>I'm </span><span className="bg-gradient-to-r from-[#FDB5CE] via-[#F875AA] to-[#FF2DD1] bg-clip-text text-transparent">Paniz</span>
        </h1>
        <h2 className="w-fit py-4  text-2xl font-[500] border-b border-b-[#ffffff14]">Junior Front-End Developer</h2>
        <p className="text-gray-400">I build clean, responsive, and modern web interfaces</p>
        <div className="flex gap-2 pt-4 text-sm">
            <button className="bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B] rounded-md px-6 py-1 border border-solid border-[#00FF9C]">View Projects</button>
            <button className="bg-[rgba(54,54,70,0.51)] px-6 py-2 border-2 border-[#ffffff14] rounded-md">Download CV</button>
        </div>
    </section>
  )
})

export default Hero