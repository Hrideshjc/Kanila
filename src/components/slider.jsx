import { useEffect, useRef } from "react";

const items = [
  "INSPIRING JOURNEYS",
  "TOP DESTINATIONS",
  "EXPERIENCE THE WORLD",
  "NATURAL FREEDOM",
];

// Star/asterisk SVG icon
function StarIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-[18px] h-[18px] flex-shrink-0 opacity-90"
    >
      <path d="M12 2 L12.8 9.2 L19.8 7.8 L14.4 13 L19.8 16.2 L12.8 14.8 L12 22 L11.2 14.8 L4.2 16.2 L9.6 13 L4.2 7.8 L11.2 9.2 Z" />
    </svg>
  );
}

// Single row of items (duplicated for seamless loop)
function TickerRow({ direction = "left", speed = 35 }) {
  const rowRef = useRef(null);

  const repeated = [...items, ...items, ...items, ...items];

  useEffect(() => {
    const el = rowRef.current;
    if (!el) return;

    // Get the width of ONE set of items
    const inner = el.querySelector(".ticker-inner");
    let pos = direction === "left" ? 0 : -inner.scrollWidth / 2;
    let raf;

    const step = () => {
      if (direction === "left") {
        pos -= speed / 60;
        if (pos <= -inner.scrollWidth / 2) pos = 0;
      } else {
        pos += speed / 60;
        if (pos >= 0) pos = -inner.scrollWidth / 2;
      }
      inner.style.transform = `translateX(${pos}px)`;
      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [direction, speed]);

  return (
    <div
      ref={rowRef}
      className="overflow-hidden w-full whitespace-nowrap flex"
    >
      <div
        className="ticker-inner inline-flex items-center"
        style={{ willChange: "transform" }}
      >
        {repeated.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-[18px] px-6 text-[clamp(13px,1.6vw,17px)] font-[800] tracking-[0.12em] text-white uppercase select-none"
          >
            <StarIcon />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ScrollingTicker() {
  return (
    <>
      <div className="bg-[#F6C21F] w-full overflow-hidden flex flex-col gap-0">
        <div className="ticker-row py-3 sm:py-6 flex items-center border-t border-white/18 first:border-t-0 h-[80px] sm:h-[110px]">
          <TickerRow direction="right" speed={40} />
        </div>
      </div>
    </>
  );
}