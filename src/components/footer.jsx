import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0877BA] text-white">
      <div className="mx-auto max-w-7xl grid gap-10 px-6 sm:px-10 lg:px-24 py-10 sm:py-14 md:grid-cols-3">

        
        <div className="flex flex-col gap-2">
          <span className="font-jost text-[13px] text-white/60 font-normal tracking-wide">
            Contact us on WhatsApp
          </span>
          <a
            href="https://wa.me/12025550147"
            className="font-playfair text-white text-[clamp(22px,2.5vw,32px)] leading-tight hover:text-[#E07A1A] transition-colors duration-300"
          >
            +1 (202) 555-0147
          </a>
        </div>

        
        <div className="flex flex-col gap-2 sm:text-center">
          <span className="font-jost text-[13px] text-white/60 font-normal tracking-wide">
            Kanila Explorer – New York Office
          </span>
          <p className="font-playfair text-white text-[clamp(24px,3vw,42px)] leading-tight">
            350 5th Avenue, New York,<br />NY 10118, USA
          </p>
        </div>

        
        <div className="flex flex-col gap-2 sm:text-right">
          <span className="font-jost text-[13px] text-white/60 font-normal tracking-wide">
            We respond within a few hours
          </span>
          <a
            href="mailto:Info@Kanila.Com"
            className="font-playfair text-white text-[clamp(20px,2vw,30px)] leading-tight hover:text-[#E07A1A] transition-colors duration-300"
          >
            Info@Kanila.Com
          </a>
        </div>

      </div>

      <div className="border-t border-white/15" />

      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-24 py-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        
        <span className="font-jost text-[13px] text-white/55 font-normal tracking-wide">
          © Kanilatravel Ltd 2026
        </span>

        
        <div className="flex flex-col items-center gap-2 text-xs text-white/70 font-jost tracking-wide sm:flex-row sm:items-center sm:justify-start">
          <span>All Rights Reserved</span>
          <span className="text-white/30">|</span>
          <a href="#" className="hover:text-white/90 transition-colors duration-200">
            Privacy Policy
          </a>
        </div>

        
        <div className="flex flex-wrap items-center justify-center gap-3">
          {[
            { icon: <FaFacebookF size={15} />, href: "#" },
            { icon: <FaInstagram size={15} />, href: "#" },
            { icon: <FaYoutube size={15} />, href: "#" },
            { icon: <FaLinkedinIn size={15} />, href: "#" },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-white/70 hover:border-white/70 hover:text-white transition duration-200"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </div>

    </footer>
  );
}