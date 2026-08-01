import { useEffect, useRef} from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function NotFound(){
    const itemsRef = useRef<(HTMLElement | null)[]>([])
    const navigate = useNavigate()

    const setRef = (element:HTMLElement | null)=>{
      if(element && !itemsRef.current.includes(element)){
        itemsRef.current.push(element)
      }
    }

    const handleButtonClick = ()=>{
        navigate('/')
    }

    useEffect(()=>{
      const observer = new IntersectionObserver((entries)=>{
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add('active')
            }
        });
      })

      itemsRef.current.forEach((item,index) => {
        setTimeout(() => {
            if(item) {observer.observe(item)}
        }, index*400);
      });

      return observer.disconnect()
    },[])
    return(
        <section className="flex flex-col text-center gap-3 md:gap-4 px-[15px] md:px-[95px] pt-[135px]">
            <h1 ref={setRef} className="text-5xl md:text-6xl lg:text-8xl text-[#8b5cf6] font-black tracking-wider drop-shadow-[0_0_5px_rgba(139,92,246,0.25)] 
            section-reveal">404</h1>
            <p ref={setRef} className="hidden md:block text-xl md:text-2xl lg:text-3xl font-semibold section-reveal">Oops! <span className="text-[#8b5cf6]">Page Not</span> <span className="text-[#d946ef]">Found</span></p>
            <div ref={setRef} className="md:hidden flex flex-col flex-wrap text-xl md:text-2xl lg:text-3xl font-semibold section-reveal">
                <span>Oops!</span>
                <p><span className="text-[#8b5cf6]">Page Not</span> <span className="text-[#d946ef]">Found</span></p>
            </div>
            <div ref={setRef} className="w-[50%] h-[2px] m-auto bg-gradient-to-r from-[#8b5cf6] via-[#d946ef] to-transparent shadow-[0_0_10px_rgba(220,100,255,.3)]
            origin-left duration-700 transition-transform section-reveal section-title-line"></div>
            <p ref={setRef} className="text-sm md:text-base mb-2 section-reveal">The page you're looking for doesn't exist or has been moved</p>
            <button ref={setRef}
            onClick={handleButtonClick}
             className="w-fit flex gap-2 justify-center justify-items-center text-center bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B]
            m-auto rounded-md px-6 md:px-14 py-2 border border-solid border-[#00FF9C] hover:bg-[position:100%_0%] hover:shadow-[#367e5f] hover:shadow-md hover:scale-105 transition-all duration-500 section-reveal">
                <FaArrowLeft className="my-auto text-sm md:text-md"/>
                <span className="text-md md:text-lg">Go Home</span>
            </button>
        </section>
    )
}

export default NotFound;