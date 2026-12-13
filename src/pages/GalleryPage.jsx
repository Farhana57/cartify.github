import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { GALLERY_ITEMS, FALLBACK_IMG } from "../data/storeData";

export default function GalleryPage({ darkMode = true }) {
  const [filter, setFilter] = useState("All");
  const [slideOffset, setSlideOffset] = useState(0);

  const tabs = [
    "All",
    "Electronics",
    "Fashion",
    "Skincare",
    "Home & Living",
    "Accessories",
  ];

  const pool =
    filter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((g) => g.category === filter);

  // Always show 3 cards per click/tab with smooth slide cycling
  const items = Array.from({ length: Math.min(3, pool.length) }, (_, idx) => {
    return pool[(slideOffset + idx) % pool.length];
  });

  const handleSelectTab = (tab) => {
    setFilter(tab);
    setSlideOffset(0);
  };

  const handleSlideNext = () => {
    if (pool.length === 0) return;
    setSlideOffset((prev) => (prev + 1) % pool.length);
  };

  const handleSlidePrev = () => {
    if (pool.length === 0) return;
    setSlideOffset((prev) => (prev - 1 + pool.length) % pool.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
          A FEAST FOR THE EYES
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold">
          From our <span className="italic text-[#D4A359]">catalog</span> to
          your space
        </h1>
        <p
          className={`text-sm max-w-xl transition-colors ${
            darkMode ? "text-[#D6C4B0]/80" : "text-[#4A3224]"
          }`}
        >
          Explore visual highlights across everyday tech, apparel, care, and
          living items.
        </p>
      </div>

      {/* Filter Pills + Smooth Slide Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {tabs.map((tab) => {
            const isSelected = filter === tab;
            return (
              <button
                key={tab}
                onClick={() => handleSelectTab(tab)}
                className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                  isSelected
                    ? "cartify-btn-gold"
                    : darkMode
                    ? "cartify-btn-outline text-[#E6D7C3]"
                    : "border border-[#CBB69C] bg-[#F3E9DC] hover:border-[#8C6438] text-[#24150D] shadow-sm transition-colors"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSlidePrev}
            aria-label="Slide previous gallery set"
            className="h-9 w-9 rounded-xl cartify-btn-outline flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={handleSlideNext}
            aria-label="Slide next gallery set"
            className="h-9 w-9 rounded-xl cartify-btn-gold flex items-center justify-center cursor-pointer"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Smooth Slide Gallery Grid (3 cards) */}
      <div
        key={`${filter}-${slideOffset}`}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-gallery-slide"
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative h-72 rounded-2xl overflow-hidden border border-[#3A2519] bg-[#24150D] text-[#FBF8F3] cartify-card-shadow"
          >
            <img
              src={item.image}
              alt={item.title}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
              className="w-full h-full object-cover cartify-img-effect"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120905] via-[#120905]/35 to-transparent group-hover:from-[#120905]/95 group-hover:via-[#120905]/45 transition-colors duration-300 flex flex-col justify-end p-5">
              <span className="text-[10px] uppercase tracking-widest text-[#D4A359] group-hover:text-[#F3D299] transition-colors font-semibold">
                {item.category}
              </span>
              <h3 className="font-serif text-xl font-bold text-[#FBF8F3] group-hover:text-[#F3D299] group-hover:translate-x-1 transition-all duration-300 mt-0.5">
                {item.title}
              </h3>
              <p className="text-xs text-[#E6D7C3]/80 group-hover:text-[#FBF8F3] transition-colors mt-1">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
