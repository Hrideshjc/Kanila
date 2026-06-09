import { useState, useEffect, useRef } from "react";
import { FaArrowRight } from "react-icons/fa";

// Hook for rolling counter animation
function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const numericTarget = parseInt(target, 10);

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * numericTarget));
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  }, [start, target, duration]);

  return count;
}

export default function TravelStatsSection() {
  const sectionRef = useRef(null);
  const [started, setStarted] = useState(false);

  const avatars = [
    "https://i.pravatar.cc/40?img=1",
    "https://i.pravatar.cc/40?img=2",
    "https://i.pravatar.cc/40?img=3",
  ];

  const count300 = useCounter("300", 2200, started);
  const count98 = useCounter("98", 1800, started);
  const count40 = useCounter("40", 1600, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const tickets = [
    {
      value: count300,
      suffix: "+",
      label: "CURATED TRAVEL EXPERIENCES",
      bg: "#0877BA",
      textColor: "#fff",
      labelColor: "rgba(255,255,255,0.75)",
    },
    {
      value: count98,
      suffix: "%",
      label: "CLIENT SATISFACTION",
      bg: "#1a1f2e",
      textColor: "#fff",
      labelColor: "rgba(255,255,255,0.6)",
    },
    {
      value: count40,
      suffix: "%",
      label: "SAVINGS WITH EARLY BOOKING",
      bg: "#f5f0e8",
      textColor: "#1a1f2e",
      labelColor: "#1a1f2e99",
    },
  ];

  const ticketMaskStyles = {
    "--s": "13px",
    maskImage:
      "radial-gradient(circle at 50% 0%, transparent var(--s), black calc(var(--s) + 1px)), radial-gradient(circle at 50% 100%, transparent var(--s), black calc(var(--s) + 1px))",
    maskSize: "calc(2 * var(--s)) 51%",
    maskRepeat: "repeat-x",
    maskPosition: "0 -1px, 0 bottom",
    WebkitMaskImage:
      "radial-gradient(circle at 50% 0%, transparent var(--s), black calc(var(--s) + 1px)), radial-gradient(circle at 50% 100%, transparent var(--s), black calc(var(--s) + 1px))",
    WebkitMaskSize: "calc(2 * var(--s)) 51%",
    WebkitMaskRepeat: "repeat-x",
    WebkitMaskPosition: "0 -1px, 0 bottom",
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen sm:min-h-[110vh] overflow-hidden flex items-center justify-center"
    >
      <div
        className="absolute inset-0 z-0 bg-fixed bg-center bg-cover"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.15) 100%), url('/src/assets/h1-bg02.jpg')",
        }}
      />

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-4 sm:px-10 py-12 sm:py-20 flex flex-col lg:flex-row items-center justify-center gap-6 sm:gap-10 h-full">
        <div className="flex-none lg:w-[340px] min-w-0 text-center lg:text-left text-white">
          <div className="flex items-center gap-2 sm:gap-2.5 mb-3 sm:mb-4 justify-center lg:justify-start flex-col sm:flex-row">
            <div className="flex items-center">
              {avatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`Person ${i + 1}`}
                  className={`w-8 sm:w-11 h-8 sm:h-11 rounded-full border-2 border-white object-cover ${
                    i === 0 ? "" : "-ml-2 sm:-ml-3"
                  }`}
                />
              ))}
              <div className="w-8 sm:w-11 h-8 sm:h-11 rounded-full border-2 border-white bg-white/25 backdrop-blur-sm flex items-center justify-center text-[10px] sm:text-[12px] font-bold text-white -ml-2 sm:-ml-3">
                50+
              </div>
            </div>
            <span className="text-xs sm:text-base font-semibold tracking-[0.02em] text-white">
              People Joined
            </span>
          </div>

            <p className="text-xs sm:text-base md:text-lg leading-relaxed sm:leading-[1.8] text-white/85 mb-4 sm:mb-8">
              Explore breathtaking volcanic landscapes, golden skies, and timeless beauty with expertly guided Mount Bromo journeys.
            </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 sm:gap-3 bg-[#0877BA] text-white rounded-full px-4 sm:px-8 py-2 sm:py-4 text-xs sm:text-base md:text-lg font-semibold tracking-[0.02em] transition duration-200 ease-out hover:bg-[#065d94] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(8,119,186,0.45)] no-underline"
          >
            Book Now <FaArrowRight size={13} />
          </a>
        </div>

        <div className="flex flex-col gap-4 md:flex-row items-stretch w-full">
          {tickets.map((t, i) => (
            <div
              key={i}
              className="relative flex-1 min-w-[220px] sm:min-w-[250px] min-h-[300px] sm:min-h-[360px] rounded-[6px] p-8 sm:p-16 transition-transform duration-300 ease-out hover:-translate-y-1.5"
              style={{
                ...ticketMaskStyles,
                background: t.bg,
                color: t.textColor,
              }}
            >
              <div>
                <div className="text-[clamp(56px,8vw,100px)] font-extralight leading-none tracking-[-0.02em] mb-3" style={{ color: t.textColor }}>
                  {t.value}
                  {t.suffix}
                </div>
              </div>
              <div>
                <div className="h-px bg-current/25 my-3" />
                <div
                  className="text-[10px] sm:text-sm font-bold uppercase tracking-[0.14em] leading-[1.4]"
                  style={{ color: t.labelColor }}
                >
                  {t.label}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
