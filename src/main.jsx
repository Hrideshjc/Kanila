import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Hero from './components/hero.jsx'
import Tourpackage from './components/tourpackage.jsx'
import Stats from './components/stats.jsx'
import ScrollingTicker from './components/slider.jsx'
import TravelSection from './components/travelsection.jsx'
import Explore from './components/explore.jsx'
import TestimonialSection from './components/testimonial.jsx'
import Tours from './components/tours.jsx'
import VideoSection from './components/videosection.jsx'
import BlogSection from './components/blog.jsx'
import CtaSliderSection from './components/ctaslidersection.jsx'
import Footer from './components/footer.jsx'


function SmoothScrollManager() {
  useEffect(() => {
    const handleClick = (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href === '#!') return;
      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    document.addEventListener('click', handleClick, { passive: false });
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return null;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SmoothScrollManager />
    <Hero />
    <Tourpackage />
    <Stats/>
    <ScrollingTicker />
    <TravelSection />
    <Explore />
    <TestimonialSection />
    <Tours />
    <VideoSection />
    <BlogSection /> 
    <CtaSliderSection />
    <Footer />
  </StrictMode>,
)