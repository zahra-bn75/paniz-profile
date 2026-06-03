import { forwardRef, useEffect, useRef } from "react"
import { useActiveSection } from "../Context/NavigationContext"

const Hero = forwardRef<HTMLElement, {contactSectionRef: React.RefObject<HTMLElement | null>}>(({contactSectionRef},ref) =>{
  const{setActiveItem} = useActiveSection()
  const itemsRef = useRef<(HTMLElement | null)[]>([])

  const setRef= (element:HTMLElement | null) =>{
    if(element && !itemsRef.current.includes(element)){
      itemsRef.current.push(element)
    }
  }

  const goToContact = ()=>{
    contactSectionRef.current?.scrollIntoView({behavior:'smooth', block:'start'})
    setActiveItem('Contact')
  }
  
  useEffect(()=>{
    itemsRef.current.forEach((item,index) => {
      setTimeout(() => {
        item?.classList.add('active')
      }, index*400);
    });
  },[])  
  return (
    <section data-section='Home' ref={ref} className="flex flex-col gap-2 bg-[radial-gradient(circle_at_top_right,_rgba(255,0,136,0.25),_rgba(121,159,255,0.25),_rgba(98,83,119,0.25),_transparent_60%)] md:pl-[95px] pl-[15px] md:py-[45px] pt-[45px] pb-[25px] backdrop-blur-lg border-b border-[#ffffff14]">
        <h1 ref={setRef} className="text-3xl md:text-4xl lg:text-5xl font-[650] section-reveal">
          <span className="text-[#ABE7B2]">Hi, </span><span>I'm </span><span className="bg-gradient-to-r from-[#FDB5CE] via-[#F875AA] to-[#FF2DD1] bg-clip-text text-transparent">Paniz</span>
        </h1>
        <h2 ref={setRef} className="w-fit md:py-3 lg:py-4 text-md md:text-xl lg:text-2xl font-[500] md:border-b md:border-b-[#ffffff14] section-reveal">Junior Front-End Developer</h2>
        <p ref={setRef} className="max-md:hidden text-gray-400 section-reveal">I build clean, responsive, and modern web interfaces</p>
        <div ref={setRef} className="flex flex-col max-md:items-start gap-2 md:flex-row md:gap-2 pt-4 md:pt-4 text-sm section-reveal">
            <button className="bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B] rounded-md px-5 md:px-6 py-2 md:py-1 border border-solid border-[#00FF9C]
            bg-[length:200%_200%] bg-[position:0_100%] hover:bg-[position:100%_0%] hover:shadow-[#367e5f] hover:shadow-md hover:scale-105 transition-all duration-500">View Projects</button>
            <button className="bg-[rgba(54,54,70,0.51)] px-5 md:px-6 py-1 md:py-2 border-2 border-[#ffffff14] rounded-md 
            hover:bg-[rgba(70,70,95,0.65)] hover:border-[#ffffff30] hover:shadow-[rgba(0,0,0,0.35)] hover:shadow-md hover:scale-105 transition-all duration-500">Download CV</button>
            <button onClick={()=>goToContact()} className="bg-[rgba(54,54,70,0.51)] px-[26px] md:px-6 py-1 md:py-2 border-2 border-[#ffffff14] rounded-md 
            hover:bg-[rgba(70,70,95,0.65)] hover:border-[#ffffff30] hover:shadow-[rgba(0,0,0,0.35)] hover:shadow-md hover:scale-105 transition-all duration-500">Contact Me</button>
        </div>
    </section>
  )
})

export default Hero