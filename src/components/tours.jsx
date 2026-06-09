import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { MdOutlineMuseum } from "react-icons/md";
import { BsCalendar3 } from "react-icons/bs";
import { TbMountain } from "react-icons/tb";

import tour1 from "../assets/tour1.jpg";
import tour2 from "../assets/tour2.webp";
import tour3 from "../assets/tour3.jpg";
import tour4 from "../assets/tour4.jpg";
import tour5 from "../assets/tour5.jpg";
import tour6 from "../assets/tour6.jpg";

/* ── Filter tabs ── */
const tabs = ["Africa", "North America", "Latin America", "Europe", "Asia Pacific"];

/* ── Tour data ── */
const tours = [
  {
    img: tour1,
    rating: 4.1,
    reviews: 8,
    title: "Peruvian Andes & Machu Picchu Trek",
    category: "Museum Tours",
    duration: "2 hours",
    price: "131.00",
    featured: false,
    icon: "museum",
  },
  {
    img: tour2,
    rating: 4.3,
    reviews: 8,
    title: "Northern Lights & Icelandic Wonders",
    category: "Museum Tours",
    duration: "2 hours",
    price: "174.00",
    featured: false,
    icon: "museum",
  },
  {
    img: tour3,
    rating: 4.4,
    reviews: 8,
    title: "Alaska Rafting On The Tatshenshini River",
    category: "Hiking",
    duration: "2 hours",
    price: "153.00",
    featured: true,
    icon: "hiking",
  },
  {
    img: tour4,
    rating: 4.2,
    reviews: 12,
    title: "Safari Through The Serengeti Plains",
    category: "Museum Tours",
    duration: "3 hours",
    price: "210.00",
    featured: false,
    icon: "museum",
  },
  {
    img: tour5,
    rating: 4.6,
    reviews: 15,
    title: "Patagonia Wilderness & Torres Del Paine",
    category: "Hiking",
    duration: "4 hours",
    price: "189.00",
    featured: true,
    icon: "hiking",
  },
  {
    img: tour6,
    rating: 4.5,
    reviews: 10,
    title: "Mediterranean Coastal Cruise & Island Hopping",
    category: "Museum Tours",
    duration: "2 hours",
    price: "245.00",
    featured: false,
    icon: "museum",
  },
];

/* ── Single tour card ── */
function TourCard({ tour }) {
  return (
    <div className="relative rounded-2xl overflow-hidden group cursor-pointer" style={{ aspectRatio: "4/3.2" }}>

      {/* Background image */}
      <img
        src={tour.img}
        alt={tour.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Gradient overlay — dark at bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />

      {/* Featured badge */}
      {tour.featured && (
        <div className="absolute top-4 left-4 bg-white/90 text-[#1a2233] text-[11px] font-jost font-semibold px-3 py-1 rounded-full tracking-wide z-10">
          Featured
        </div>
      )}

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-white font-jost font-semibold text-[13px]">{tour.rating}</span>
          <FaStar size={13} color="#E07A1A" />
          <span className="text-white/70 font-jost text-[12px]">({tour.reviews} reviews)</span>
        </div>

        {/* Title */}
        <h3 className="font-playfair font-bold text-white text-[clamp(17px,1.6vw,21px)] leading-snug mb-3">
          {tour.title}
        </h3>

        {/* Category + duration */}
        <div className="flex items-center gap-3 text-white/80 font-jost text-[12px] mb-4">
          <span className="flex items-center gap-1.5">
            {tour.icon === "museum"
              ? <MdOutlineMuseum size={13} />
              : <TbMountain size={13} />
            }
            {tour.category}
          </span>
          <span className="text-white/40">|</span>
          <span className="flex items-center gap-1.5">
            <BsCalendar3 size={12} />
            {tour.duration}
          </span>
        </div>

        {/* Price + button */}
        <div className="flex items-center justify-between">
          <div className="text-white font-jost">
            <span className="text-[12px] font-normal opacity-80">From </span>
            <span className="text-[20px] font-bold">${tour.price}</span>
          </div>

          <button className="flex items-center gap-2 bg-[#E07A1A] hover:bg-[#c4660e] text-white font-jost font-semibold text-[13px] px-5 py-2.5 rounded-full transition-all duration-300 tracking-wide">
            View Tour
            <span className="flex items-center gap-0.5 text-[15px] font-bold" style={{ letterSpacing: "-2px" }}>»</span>
            <FiArrowRight size={14} />
          </button>
        </div>

      </div>
    </div>
  );
}

/* ── Main export ── */
export default function ToursSection() {
  const [activeTab, setActiveTab] = useState("Africa");

  return (
    <section className="w-full bg-[#f7f4f0] py-16 px-4 sm:px-8 lg:px-16">

      {/* ── Heading ── */}
      <div className="text-center mb-10">
        <span className="font-dancing text-[22px] text-[#E07A1A] block mb-3">
          Example Trips
        </span>

        <div className="flex items-center justify-center gap-4">
          <span className="text-[#1a2233] text-xl select-none">→</span>
          <h2 className="font-playfair font-bold text-[#1a2233] text-[clamp(30px,4vw,54px)] leading-tight">
            Book Your Tour
          </h2>
          <span className="text-[#1a2233] text-xl select-none rotate-180">→</span>
        </div>
      </div>

      {/* ── Filter tabs ── */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-full font-jost text-[14px] font-medium border transition-all duration-250 ${
              activeTab === tab
                ? "bg-[#E07A1A] text-white border-[#E07A1A]"
                : "bg-white text-[#1a2233] border-[#d9d5d0] hover:border-[#E07A1A] hover:text-[#E07A1A]"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ── 3×2 cards grid ── */}
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tours.map((tour, i) => (
          <TourCard key={i} tour={tour} />
        ))}
      </div>

    </section>
  );
}