import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const experiences = [
  {
    title: "City Tours",
    image:
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Cruises",
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Hiking",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
];

function App() {
  return (
    <main id="explore" className="min-h-screen bg-slate-100 text-slate-950">
      <section className="m-auto overflow-hidden min-h-screen max-w-7xl px-6 py-12 sm:px-8 sm:py-16 lg:px-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] lg:items-center lg:gap-20">
        <div className="max-w-xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-orange-500">
            Travel Your Way
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            Explore
            <span className="block">Activities</span>
          </h1>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href="#activities"
              className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-orange-600"
            >
              View
              <span className="ml-2 text-base">→</span>
            </a>
          </div>
        </div>

        <div id="activities" className="mt-14 lg:mt-0">
          <Swiper
            modules={[Pagination]}
            loop
            pagination={{ clickable: true }}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1.05 },
              768: { slidesPerView: 1.2 },
              1024: { slidesPerView: 1.75 },
              1280: { slidesPerView: 2.3 },
            }}
            className="overflow-visible"
          >
            {experiences.map((item) => (
              <SwiperSlide key={item.title} className="flex justify-center px-2 sm:px-0">
                <article className="relative overflow-hidden rounded-[50%_50%_0_0] bg-white shadow-[0_30px_80px_-45px_rgba(15,23,42,0.25)] h-[460px] sm:h-[520px] lg:h-[560px] w-full max-w-[440px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/10 to-transparent" />
                  <div className="absolute bottom-8 left-6 right-6">
                    <div className="flex items-center justify-between rounded-full bg-white/95 px-5 py-4 text-base font-semibold text-slate-950 shadow-sm sm:text-lg">
                      <span className="tracking-tight">{item.title}</span>
                      <span className="text-2xl text-orange-500">→</span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </main>
  );
}

export default App;