import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import BanffImage from "../assets/banff.jpg";
import BarcelonaImage from "../assets/barcelona.jpg";
import BuenosAiresImage from "../assets/Buenosaires.jpg";
import CartagenaImage from "../assets/Cartagena.jpg";
import GalapagosImage from "../assets/galapagos.jpg";
import HawaiiImage from "../assets/Hawaii.jpg";
import IcelandImage from "../assets/iceland.webp";
import MaldivesImage from "../assets/maldives.jpg";
import MiamiImage from "../assets/miami.jpg";
import NileCruiseImage from "../assets/Historia-Nile-Cruise.webp";
import PhuketImage from "../assets/phuket.webp";
import PragueImage from "../assets/prague.jpg";
import QueenstownImage from "../assets/Queenstown.jpg";
import RioDeJaneiroImage from "../assets/riodejaneiro.jpg";
import SantoriniImage from "../assets/santorini.webp";
import SaharaImage from "../assets/sahara.jpg";
import SeoulImage from "../assets/seoul.webp";
import SerengetiImage from "../assets/Serengeti.jpg";
import Route66Image from "../assets/route66.jpg";
import ZanzibarImage from "../assets/zanzibar.jpg";

const tabs = [
  { value: "africa", label: "Africa" },
  { value: "north-america", label: "North America" },
  { value: "latin-america", label: "Latin America" },
  { value: "europe", label: "Europe" },
  { value: "asia-pacific", label: "Asia Pacific" },
];

const destinations = {
  africa: [
    {
      title: "Serengeti",
      subtitle: "5 Tours",
      image: SerengetiImage,
    },
    {
      title: "Nile Cruise",
      subtitle: "7 Tours",
      image: NileCruiseImage,
    },
    {
      title: "Zanzibar",
      subtitle: "6 Tours",
      image: ZanzibarImage,
    },
    {
      title: "Sahara",
      subtitle: "4 Tours",
      image: SaharaImage,
    },
  ],
  "north-america": [
   
    {
      title: "Banff",
      subtitle: "3 Tours",
      image: BanffImage,
    },
    {
      title: "Hawaii",
      subtitle: "5 Tours",
      image: HawaiiImage,
    },
    {
      title: "Route 66",
      subtitle: "4 Tours",
      image: Route66Image,
    },
    {
      title: "Miami",
      subtitle: "6 Tours",
      image: MiamiImage,
    },
  ],
  "latin-america": [
    {
      title: "Rio de Janeiro",
      subtitle: "5 Tours",
      image: RioDeJaneiroImage,
    },
    {
      title: "Buenos Aires",
      subtitle: "3 Tours",
      image: BuenosAiresImage,
    },
    {
      title: "Cartagena",
      subtitle: "6 Tours",
      image: CartagenaImage,
    },
    {
      title: "Galapagos",
      subtitle: "2 Tours",
      image: GalapagosImage,
    },
  ],
  europe: [

    {
      title: "Santorini",
      subtitle: "3 Tours",
      image: SantoriniImage,
    },
    {
      title: "Barcelona",
      subtitle: "9 Tours",
      image: BarcelonaImage,
    },
    {
      title: "Iceland",
      subtitle: "6 Tours",
      image: IcelandImage,
    },
    {
      title: "Prague",
      subtitle: "5 Tours",
      image: PragueImage,
    },
  ],
  "asia-pacific": [
    {
      title: "Queenstown",
      subtitle: "4 Tours",
      image: QueenstownImage,
    },
    {
      title: "Phuket",
      subtitle: "6 Tours",
      image: PhuketImage,
    },
    {
      title: "Seoul",
      subtitle: "8 Tours",
      image: SeoulImage,
    },
    {
      title: "Maldives",
      subtitle: "7 Tours",
      image: MaldivesImage,
    },
  ],
};

function App() {
  const [activeTab, setActiveTab] = useState("africa");
  const activeDestinations = destinations[activeTab];

  return (
    <main id="tours" className="min-h-[105vh] bg-slate-50 px-4 py-10 sm:px-8 sm:py-16">
      <div className="mx-auto max-w-7xl text-center">
        <p
          className="text-sm uppercase tracking-[0.35em] text-orange-500 mb-4"
          style={{ fontFamily: '"Jost", sans-serif' }}
        >
          Tour Activity
        </p>
        <h1
          className="text-5xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-slate-900 leading-[1.02] mb-10"
          style={{ fontFamily: '"Jost", sans-serif' }}
        >
          Our Tour Package Ensures A Seamless And Memorable Adventure
        </h1>
      </div>

      <section className="mx-auto w-full max-w-7xl">
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab) => {
            const isActive = tab.value === activeTab;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => setActiveTab(tab.value)}
                className={`rounded-full px-4 py-2.5 text-xs sm:px-5 sm:py-3 sm:text-sm font-semibold transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                    : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          loop
          spaceBetween={16}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1.15 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2.25 },
            1280: { slidesPerView: 3.1 },
            1600: { slidesPerView: 4 },
          }}
          className="py-3"
        >
          {activeDestinations.map((destination, index) => {
            const translateClass =
              index % 2 === 0 ? "sm:-translate-y-3" : "sm:translate-y-3";
            return (
              <SwiperSlide key={destination.title}>
                <article
                  className={`group relative overflow-hidden rounded-[32px] border border-slate-200 bg-slate-900/5 shadow-xl shadow-slate-300/20 transition-transform duration-200 ${translateClass} min-h-[380px] sm:min-h-[440px] md:min-h-[520px]`}
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url(${destination.image})` }}
                  />
                  <div className="absolute inset-0 bg-slate-950/35" />
                  <div className="relative flex h-full flex-col justify-end p-6 text-white">
                    <div className="mb-6 flex items-center gap-3 text-sm text-slate-100/75">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10">
                        →
                      </span>
                      <span>{destination.subtitle}</span>
                    </div>
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {destination.title}
                    </h2>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </section>
    </main>
  );
}

export default App;