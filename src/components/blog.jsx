import { FiArrowRight } from "react-icons/fi";
import { FaDiamond } from "react-icons/fa6";

import blog1 from "../assets/blog1.webp";
import blog2 from "../assets/blog-2.jpg";
import blog3 from "../assets/blog3.jpg";

const posts = [
  {
    img: blog1,
    date: "April 8, 2026",
    author: "Admin",
    title: "The Future Of Sustainable Trekking: Why 2026 Is A Turning Point For Conservation",
  },
  {
    img: blog2,
    date: "April 8, 2026",
    author: "Admin",
    title: "8 New & Trending OARS Adventures For 2026",
  },
  {
    img: blog3,
    date: "April 8, 2026",
    author: "Admin",
    title: "Why Solo Travelers Thrive On Multi-Day River Trips",
  },
];

export default function BlogSection() {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-8 lg:px-16">

      {/* ── Section heading ── */}
      <div className="text-center mb-12">

        {/* "Our Blog" script */}
        <span className="font-dancing text-[22px] text-[#E07A1A] block mb-3">
          Our Blog
        </span>

        {/* Title with decorative arrows */}
        <div className="flex items-center justify-center gap-4">
          {/* Left arrow deco */}
          <span className="text-[#1a2233] text-xl select-none">→</span>

          <h2 className="font-playfair font-bold text-[#1a2233] text-[clamp(28px,4vw,52px)] leading-tight">
            Articles By Our Specialists
          </h2>

          {/* Right arrow deco */}
          <span className="text-[#1a2233] text-xl select-none rotate-180">→</span>
        </div>

      </div>

      {/* ── Cards grid ── */}
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <article key={i} className="flex flex-col">

            {/* Image */}
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden mb-5">
              <img
                src={post.img}
                alt={post.title}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Date + author */}
            <div className="flex items-center gap-2 text-[13px] text-gray-500 font-jost mb-3">
              <span>{post.date}</span>
              <FaDiamond size={7} color="#E07A1A" />
              <span>{post.author}</span>
            </div>

            {/* Title */}
            <h3 className="font-playfair font-bold text-[#1a2233] text-[clamp(18px,1.8vw,22px)] leading-snug mb-5">
              {post.title}
            </h3>

            {/* View More button */}
            <button className="group flex items-center gap-3 hover:gap-4 transition-all duration-300 bg-transparent border-none cursor-pointer font-jost text-[14px] font-medium text-[#1a2233] tracking-wide mt-auto w-fit">
              View More
              <span className="w-8 h-8 rounded-full border border-[#E07A1A] flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:bg-[#E07A1A]">
                <FiArrowRight size={15} color="#E07A1A" className="group-hover:text-white transition-colors duration-300" />
              </span>
            </button>

          </article>
        ))}
      </div>

    </section>
  );
}