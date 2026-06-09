import { useRef } from "react";
import { FiArrowRight } from "react-icons/fi";
import BackgroundVideo from "../assets/13660273_3840_2160_25fps.mp4";

export default function VideoSection() {
  const videoRef = useRef(null);

  return (
    <section id="contact" className="relative w-full h-[85vh] sm:h-screen min-h-[520px] overflow-hidden flex items-end justify-center pb-12 sm:pb-16">

      
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover object-center z-0 pointer-events-none"
        style={{ transform: 'translate3d(0,0,0)', willChange: 'transform, opacity' }}
        src={BackgroundVideo}
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40 z-10" />

      
      <div className="relative z-20 text-center w-full max-w-4xl px-6 py-10 sm:py-0">

        
        <span className="font-dancing text-[clamp(16px,2.5vw,24px)] text-[#E07A1A] block mb-4 tracking-wide">
          I Want To Explore
        </span>

        
        <h2 className="font-playfair font-black text-[clamp(34px,8vw,90px)] text-white uppercase leading-none tracking-tight mb-10 [text-shadow:0_4px_24px_rgba(0,0,0,0.35)] sm:tracking-[-1px]">
          Travel Itineraries
        </h2>

        
        <button className="group inline-flex items-center gap-3 hover:gap-5 transition-all duration-300 bg-transparent border-none cursor-pointer font-jost text-[14px] sm:text-[15px] font-medium text-white tracking-wider">
          View All Tours
          <span className="w-10 h-10 rounded-full border border-white/70 flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-white/15 group-hover:border-white">
            <FiArrowRight size={18} color="white" />
          </span>
        </button>

      </div>

    </section>
  );
}