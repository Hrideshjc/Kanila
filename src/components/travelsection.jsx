import { useEffect, useRef, useState } from "react";
import { FiMap, FiSend } from "react-icons/fi";
import { MdFlight } from "react-icons/md";

// 👇 REPLACE these with your actual image paths from assets

import compassImg from "../assets/compass.png"; // compass image
import airplaneImg from "../assets/planeroute.png"; // airplane image

// ---- scroll progress hook (0 to 1 as section scrolls into view) ----
function useInViewProgress(ref) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = vh + rect.height;
      const done = vh - rect.top;
      setProgress(Math.min(1, Math.max(0, done / total)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [ref]);
  return progress;
}

// ---- steps data ----
const steps = [
  {
    icon: <FiMap size={22} />,
    title: "Choose Destination",
    desc: "With nearly half a million attractions, hotels & more, you're sure to find joy.",
  },
  {
    icon: <MdFlight size={22} />,
    title: "Check Availability",
    desc: "With nearly half a million attractions, hotels & more, you're sure to find joy.",
  },
  {
    icon: <FiSend size={22} />,
    title: "Let's Go",
    desc: "With nearly half a million attractions, hotels & more, you're sure to find joy.",
  },
];

export default function TravelSection() {
  const sectionRef = useRef(null);
  const progress = useInViewProgress(sectionRef);

  // Animation values driven by scroll
  const compassY = -progress * 420;   // compass moves UP (px)
  const planeX   = progress * 220;   // airplane moves RIGHT (px)

  return (
    <>
      {/* Jost font */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700;800&display=swap');
        * { font-family: 'Jost', sans-serif; }
      `}</style>

      <section
        id="travel"
        ref={sectionRef}
        className="relative bg-white overflow-hidden"
        style={{ minHeight: "100vh" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-20 md:py-28 flex flex-col md:flex-row items-center gap-8 sm:gap-12 md:gap-0">

          {/* ======= LEFT: animated decorative images ======= */}
          <div
            className="relative w-full md:w-1/2 flex items-center justify-center"
            style={{ minHeight: "300px" }}
          >

            

            {/* Orange discount badge — static */}
            <div
              className="absolute rounded-full flex flex-col items-center justify-center text-white font-bold shadow-lg"
              style={{
                background: "#F97316",
                width: "clamp(130px, 18vw, 180px)",
                height: "clamp(130px, 18vw, 180px)",
                left: "0%",
                top: "0%",
                zIndex: 4,
              }}
            >
              <span className="text-xs font-semibold tracking-widest uppercase">UPTO</span>
              <span className="text-4xl font-extrabold leading-none">40%</span>
              <span className="text-xs font-semibold tracking-widest uppercase">OFF</span>
            </div>

            {/* 🧭 COMPASS — center right, scrolls UP */}
            <div
              className="absolute"
              style={{
                width: "clamp(260px, 22vw, 220px)",
                right: "4%",
                top: "-8%",
                transform: `translateY(${compassY}px)`,
                transition: "transform 0.05s linear",
                zIndex: 3,
              }}
            >
              <img src={compassImg} alt="compass" className="w-full h-full object-contain" />
            </div>

            

            {/* ✈️ AIRPLANE — moves RIGHT on scroll */}
            <div
              className="absolute"
              style={{
                width: "clamp(360px, 22vw, 220px)",
                bottom: "0%",
                left: `calc(6% + ${planeX}px)`,
                transition: "left 0.05s linear",
                zIndex: 5,
              }}
            >
              <img src={airplaneImg} alt="airplane" className="w-full h-full object-contain" />
            </div>

          </div>

          {/* ======= RIGHT: text content (static) ======= */}
          <div className="w-full md:w-1/2 md:pl-10">

            <p className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3" style={{ color: "#F97316" }}>
              Let's Go Together
            </p>

            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4 sm:mb-6"
              style={{ color: "#1a2e44" }}
            >
              Bringing Your Travel<br />Dreams To Life
            </h2>

            <div className="flex items-center gap-1 mb-3 sm:mb-5">
              <div className="w-1 h-5 sm:h-6 rounded-full" style={{ background: "#0877BA" }} />
              <div className="w-4 h-0.5 sm:h-1 rounded-full" style={{ background: "#F6C21F" }} />
            </div>

            <p className="text-gray-500 text-sm sm:text-base md:text-lg leading-relaxed mb-6 sm:mb-10 max-w-lg">
              Journey with us on fully customized itineraries through Indonesia's diverse waters —
              where private waves break, islands invite exploration, and biodiverse lands awaken
              your inner explorer.
            </p>

            {/* Steps list */}
            <div className="flex flex-col">
              {steps.map((step, i) => (
                <div key={i} className="flex items-start gap-3 sm:gap-5 relative">

                  {/* Dashed connector line between steps */}
                  {i < steps.length - 1 && (
                    <div
                      className="absolute left-[18px] sm:left-[22px] top-[52px]"
                      style={{ width: "2px", height: "52px", borderLeft: "2px dashed #ccc" }}
                    />
                  )}

                  {/* Icon circle */}
                  <div
                    className="relative z-10 flex-shrink-0 flex items-center justify-center rounded-full text-white shadow"
                    style={{ width: 40, height: 40, background: "#F97316", marginTop: "4px", minWidth: 40 }}
                  >
                    {step.icon}
                  </div>

                  {/* Step text */}
                  <div className="pb-6 sm:pb-10">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">{step.title}</h3>
                    <p className="text-gray-500 text-xs sm:text-sm leading-relaxed max-w-sm">{step.desc}</p>
                  </div>

                </div>
              ))}
            </div>

            {/* CTA button */}
            <button
              className="mt-2 sm:mt-4 inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-8 py-2.5 sm:py-4 rounded-full text-white font-semibold text-sm sm:text-base shadow-lg hover:opacity-90 transition-opacity"
              style={{ background: "#F97316" }}
            >
              Contact Us <span>»»</span>
            </button>

          </div>
        </div>
      </section>
    </>
  );
}