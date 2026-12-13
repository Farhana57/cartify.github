import React, { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { HERO_SLIDES } from "../data/products";

export default function HeroSlider({ darkMode }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  const slide = HERO_SLIDES[current];

  return (
    <section
      id="home"
      className={`pt-6 pb-10 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        darkMode ? "bg-[#180F0A]" : "bg-[#FBF8F3]"
      }`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl min-h-[430px] sm:min-h-[500px] flex items-center bg-[#2A1910]">
          {/* Background Image */}
          <img
            src={slide.image}
            alt={slide.titleLine1}
            className="absolute inset-0 w-full h-full object-cover object-center opacity-60 transition-all duration-700 scale-105"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1F120B] via-[#26160D]/85 to-transparent" />

          {/* Left Content */}
          <div className="relative z-10 max-w-2xl px-8 sm:px-14 lg:px-16 py-12 text-[#FBF8F3]">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.25em] uppercase text-[#D4A359] mb-4">
              ✦ {slide.badge}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              {slide.titleLine1}
              <span className="block italic font-normal text-[#D4A359] mt-1">
                {slide.titleLine2}
              </span>
            </h1>
            <p className="mt-5 text-sm sm:text-base text-[#E6D7C3]/85 max-w-md leading-relaxed">
              {slide.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D4A359] hover:bg-[#c29147] text-[#1F130C] font-semibold text-sm transition-all shadow-lg"
              >
                {slide.cta}
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          {/* Left / Right Arrows */}
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/35 hover:bg-[#D4A359] text-white hover:text-[#1F130C] items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-black/35 hover:bg-[#D4A359] text-white hover:text-[#1F130C] items-center justify-center backdrop-blur-sm transition-colors cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>

          {/* Bottom Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrent(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  current === idx
                    ? "w-8 bg-[#D4A359]"
                    : "w-2.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
