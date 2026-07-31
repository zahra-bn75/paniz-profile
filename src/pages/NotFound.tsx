import { FaArrowLeft } from "react-icons/fa";

function NotFound(){
    return(
        <section className="flex flex-col text-center gap-4 px-[95px] pt-[135px]">
            <h1 className="text-8xl text-[#8b5cf6] font-black tracking-wider drop-shadow-[0_0_5px_rgba(139,92,246,0.25)]">404</h1>
            <p className="text-3xl font-semibold">Oops! <span className="text-[#8b5cf6]">Page Not</span> <span className="text-[#d946ef]">Found</span></p>
            <p className="text-base mb-2">The page you're looking for doesn't exist or has been moved</p>
            <button className="w-fit flex gap-2 justify-center justify-items-center text-center bg-gradient-to-tr from-[#0c5745] via-[#367e5f] to-[#73EC8B]
            m-auto rounded-md px-14 py-2 border border-solid border-[#00FF9C]">
                <FaArrowLeft className="my-auto text-md"/>
                <span className="text-lg">Go Home</span>
            </button>
        </section>
    )
}

export default NotFound;