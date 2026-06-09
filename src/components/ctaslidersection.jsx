import { useState, useEffect, useRef } from "react";
import { FiArrowRight } from "react-icons/fi";

import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";
import slide4 from "../assets/slide4.jpg";
import slide5 from "../assets/slide5.jpg";
import BG_IMAGE from "../assets/bg-image.avif"; // Replace with your actual background image

const slides = [slide1, slide2, slide3, slide4, slide5];

export default function CtaSliderSection() {
  const [active, setActive] = useState(2);
  const [isMobile, setIsMobile] = useState(false);
  const timerRef = useRef(null);

  
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  /* Auto-advance every 3s */
  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, 3000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const goTo = (i) => {
    setActive(i);
    startTimer();
  };

  const prev = () => goTo((active - 1 + slides.length) % slides.length);
  const next = () => goTo((active + 1) % slides.length);

  /* On mobile show only 3 cards */
  const visibleSlides = isMobile
    ? [
        { src: slides[(active - 1 + slides.length) % slides.length], originalIndex: (active - 1 + slides.length) % slides.length },
        { src: slides[active], originalIndex: active },
        { src: slides[(active + 1) % slides.length], originalIndex: (active + 1) % slides.length },
      ]
    : slides.map((src, i) => ({ src, originalIndex: i }));

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ minHeight: "100vh" }}
    >

      {/*  Sticky background  */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('${BG_IMAGE}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
          backgroundColor: "#1a2233",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 z-10 bg-black/55" />

      {/*  Content  */}
      <div className="relative z-20 flex flex-col items-center pt-12 sm:pt-16 pb-0">

        {/* Heading */}
        <div className="text-center px-5 mb-7 sm:mb-8">
          <h2 className="font-playfair font-bold text-white leading-tight"
            style={{ fontSize: "clamp(22px, 4vw, 56px)" }}
          >
            Plan Your Luxury Holiday Today<br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            Create Memories That Last A Lifetime
          </h2>
        </div>

        {/* Get In Touch button */}
        <button
          className="flex items-center gap-2 bg-[#E07A1A] hover:bg-[#c4660e] text-white font-jost font-semibold rounded-full transition-all duration-300 mb-10 sm:mb-16 tracking-wide"
          style={{ fontSize: "clamp(13px, 1.5vw, 15px)", padding: "12px 28px" }}
        >
          Get In Touch
          <span style={{ letterSpacing: "-2px", fontSize: "17px" }}>»</span>
          <FiArrowRight size={15} />
        </button>

        {/*  Image slider  */}
        <div className="w-full flex items-end justify-center gap-2 sm:gap-3 lg:gap-4 px-2 sm:px-4 overflow-hidden">
          {visibleSlides.map(({ src, originalIndex }) => {
            const isActive = originalIndex === active;

            /* Sizes differ by breakpoint — controlled via inline style with clamp */
            const width = isActive
              ? isMobile ? "55vw" : "clamp(240px, 30vw, 460px)"
              : isMobile ? "20vw" : "clamp(90px, 15vw, 230px)";

            const height = isActive
              ? isMobile ? "52vw" : "clamp(260px, 34vw, 440px)"
              : isMobile ? "36vw" : "clamp(180px, 22vw, 310px)";

            return (
              <div
                key={originalIndex}
                onClick={() => goTo(originalIndex)}
                className="relative flex-shrink-0 cursor-pointer overflow-hidden rounded-xl sm:rounded-2xl transition-all duration-500 ease-in-out"
                style={{
                  width,
                  height,
                  alignSelf: "flex-end",
                  opacity: isActive ? 1 : 0.72,
                }}
              >
                <img
                  src={src}
                  alt={`Slide ${originalIndex + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Dim inactive cards */}
                {!isActive && (
                  <div className="absolute inset-0 bg-black/25 rounded-xl sm:rounded-2xl" />
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/*  Dot indicators + mobile arrows  */}
      <div className="relative z-20 flex items-center justify-center gap-4 py-5 sm:py-6">

        {/* Prev arrow mobile only */}
        <button
          onClick={prev}
          className="sm:hidden w-8 h-8 rounded-full border border-white/40 flex items-center justify-center text-white/70 hover:border-white hover:text-white transition-all"
        >
          <FiArrowRight size={14} className="rotate-180" />
        </button>

        {/* Dots */}
        <div className="flex items-center gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active
                  ? "w-6 h-2 bg-[#E07A1A]"
                  : "w-2 h-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Next arrow mobile only */}
        <button
          onClick={next}
          className="sm:hidden w-8 h-8 rounded-full border border-white/40 flex items-center justify-center text-white/70 hover:border-white hover:text-white transition-all"
        >
          <FiArrowRight size={14} />
        </button>

      </div>

    </section>
  );
}