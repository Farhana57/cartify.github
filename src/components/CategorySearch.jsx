import React from "react";
import { Search, X } from "lucide-react";
import { CATEGORIES } from "../data/products";

export default function CategorySearch({
  darkMode,
  selectedCategory,
  setSelectedCategory,
  searchQuery,
  setSearchQuery,
}) {
  return (
    <section
      id="categories"
      className={`py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        darkMode ? "bg-[#180F0A]" : "bg-[#FBF8F3]"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <div
          className={`rounded-3xl p-6 sm:p-8 border transition-colors ${
            darkMode
              ? "bg-[#23150E] border-[#382318]"
              : "bg-[#EFE4D6]/85 border-[#E2D2BE]"
          }`}
        >
          {/* Heading */}
          <div className="text-center mb-6">
            <h2
              className={`font-serif text-lg sm:text-xl font-bold tracking-[0.18em] uppercase ${
                darkMode ? "text-[#FBF8F3]" : "text-[#2A1910]"
              }`}
            >
              Browse Categories
            </h2>
            <p className="text-xs text-[#D4A359] mt-1 font-medium">
              ✦ Pick your favourite department ✦
            </p>
          </div>

          {/* Category Thumbnail Grid */}
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 sm:gap-4">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`group flex flex-col items-center p-2.5 rounded-2xl border transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#2C1B12] border-[#D4A359] shadow-lg scale-[1.03]"
                      : darkMode
                      ? "bg-[#1B100A] border-[#382318] hover:border-[#D4A359]/60"
                      : "bg-[#FBF8F3] border-[#DFCBB4] hover:border-[#D4A359]"
                  }`}
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden mb-2">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <span
                    className={`text-[11px] sm:text-xs font-semibold text-center leading-tight ${
                      isActive
                        ? "text-[#D4A359]"
                        : darkMode
                        ? "text-[#E6D7C3]"
                        : "text-[#2A1910]"
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Input Bar */}
          <div className="mt-7 max-w-md mx-auto relative">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9C826B]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search watches, gadgets, cakes, skincare..."
              className={`w-full pl-11 pr-10 py-2.5 rounded-full text-sm border outline-none transition-colors ${
                darkMode
                  ? "bg-[#180F0A] border-[#3D271B] text-[#FBF8F3] placeholder-[#8A705A] focus:border-[#D4A359]"
                  : "bg-white border-[#DCC8B0] text-[#2A1910] placeholder-[#9C826B] focus:border-[#D4A359]"
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9C826B] hover:text-[#D4A359]"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
