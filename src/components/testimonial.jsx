import { FaStar } from "react-icons/fa";
import { SiTrustpilot } from "react-icons/si";
import { TbPlaneInflight } from "react-icons/tb";
import TestimonialPhoto from "../assets/h1-banner5.jpg";
import ABTA from "../assets/logo-abta.png";
import ForbesLogo from "../assets/logo-forbes.png";
import IncLogo from "../assets/logo-inc.png";
import RobbReport from "../assets/logo-robb.png";
import IataLogo from "../assets/logo-iata.png";
import CNBCLogo from "../assets/logo-cnbc.png";

/* ── Google Font ── */
const FontStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700;800;900&display=swap');

    /* Auto-scrolling logo ticker */
    @keyframes ticker {
      0%   { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .ticker-track {
      display: flex;
      width: max-content;
      gap: 10rem;
      animation: ticker 22s linear infinite;
    }
    .ticker-track:hover { animation-play-state: paused; }
  `}</style>
);

/* ── Logo data — replace src with your asset paths ── */
const logos = [
  { name: "ABTA",        src: ABTA },
  { name: "Forbes",      src: ForbesLogo },
  { name: "Inc.",        src: IncLogo },
  { name: "Robb Report", src: RobbReport },
  { name: "IATA",        src: IataLogo },
  { name: "CNBC",        src: CNBCLogo },
];

export default function TestimonialSection() {
  return (
    <>
      <FontStyle />

      <section id="testimonials" className="bg-[#0877BA] min-h-screen flex flex-col justify-between">
        {/* ══════════ TOP: main testimonial content ══════════ */}
        <div className="flex-1 grid grid-cols-1 gap-0 items-center px-6 py-10 lg:grid-cols-3 lg:px-20 lg:py-20">

          {/* ── LEFT: heading + trustpilot ── */}
          <div className="lg:pr-10">
            <h2 className="text-white font-black leading-[1.15] mb-10 text-[clamp(28px,3.5vw,44px)]">
              Trusted By Hundreds Of Happy Clients
            </h2>

            <div className="mb-5 opacity-70">
              <TbPlaneInflight size={36} color="#ffffff" />
            </div>

            <div className="flex items-center gap-2 mb-2 text-white">
              <SiTrustpilot size={22} color="#00b67a" />
              <span className="font-semibold text-[17px]">Trustpilot</span>
            </div>

            <p className="text-[14px] text-white/70 font-normal">
              Average rating 4.9/5 from 597 reviews
            </p>
          </div>

          {/* ── CENTER: circular photo ── */}
          <div className="flex justify-center items-center">
            <div className="w-[clamp(220px,22vw,300px)] aspect-square rounded-[50%_50%_0_0] overflow-hidden bg-white/10">
              <img
                src={TestimonialPhoto}
                alt="Happy client"
                className="w-full h-full object-cover block"
              />
            </div>
          </div>

          {/* ── RIGHT: review text + name ── */}
          <div className="lg:pl-10">
            <div className="flex gap-1.5 mb-5">
              {[1,2,3,4,5].map((i) => (
                <FaStar key={i} size={20} color="#F6C21F" />
              ))}
            </div>

            <h3 className="text-white font-bold leading-[1.3] mb-5 text-[clamp(18px,2vw,26px)]">
              Top Travel Theme With Fast Support
            </h3>

            <p className="text-white/80 text-[clamp(13px,1.2vw,15px)] leading-[1.8] mb-8">
              The theme works flawlessly and delivers a stunning design. It
              includes powerful built-in features, eliminating the need for extra
              plugins. Support is responsive and helpful—every issue was resolved
              within 24 hours.
            </p>

            <div className="w-12 h-[2px] bg-white/30 mb-5" />

            <p className="text-white font-semibold text-[15px] mb-1">John Doe</p>
            <p className="text-white/60 text-[13px]">Ceo, Company Name</p>
          </div>
        </div>
        {/* end testimonial-grid */}

        {/* ══════════ BOTTOM: logo slider strip ══════════ */}
        <div className="border-t border-white/15 py-10 overflow-hidden">
          <div className="ticker-track flex items-center gap-8">
            {[...logos, ...logos].map((logo, i) => (
              <img
                key={i}
                src={logo.src}
                alt={logo.name}
                className="flex-shrink-0 h-9 w-auto object-contain opacity-80 transition-opacity duration-200 hover:opacity-100"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}