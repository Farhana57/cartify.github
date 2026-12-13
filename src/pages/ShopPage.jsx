import React, { useState } from "react";
import { Plus, Search, X, Eye, ShoppingBag } from "lucide-react";
import { CATEGORIES, PRODUCTS, FALLBACK_IMG } from "../data/storeData";

export default function ShopPage({ darkMode = true, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const visibleCategories =
    activeCategory === "all"
      ? CATEGORIES.filter((c) => c.id !== "all")
      : CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
      {/* Page Header */}
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
          THE FULL CATALOG
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold">
          Our <span className="italic text-[#D4A359]">shop</span>
        </h1>
        <p
          className={`text-sm max-w-2xl transition-colors ${
            darkMode ? "text-[#D6C4B0]/80" : "text-[#4A3224]"
          }`}
        >
          Browse across electronics, fashion, skincare, home essentials, and
          accessories—filter by category or search directly.
        </p>
      </div>

      {/* Category Filter + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                  isSelected
                    ? "cartify-btn-gold"
                    : darkMode
                    ? "cartify-btn-outline text-[#E6D7C3]"
                    : "border border-[#CBB69C] bg-[#F3E9DC] hover:border-[#8C6438] text-[#24150D] shadow-sm transition-colors"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            size={16}
            className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${
              darkMode ? "text-[#B89F82]" : "text-[#6E4F3B]"
            }`}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-[#D4A359] shadow-md transition-colors ${
              darkMode
                ? "bg-[#24150D] border-[#3E281B] text-[#FBF8F3] placeholder-[#A89074]"
                : "bg-white border-[#CBB69C] text-[#24150D] placeholder-[#7D5E49]"
            }`}
          />
        </div>
      </div>

      {/* Category Banners + Product Grids (6 cards per category) */}
      <div className="space-y-14">
        {visibleCategories.map((cat) => {
          const items = PRODUCTS.filter(
            (p) =>
              p.category === cat.id &&
              p.name.toLowerCase().includes(query.toLowerCase())
          ).slice(0, 6);

          if (items.length === 0) return null;

          return (
            <section key={cat.id} className="space-y-6">
              {/* Category Banner */}
              <div className="relative h-40 rounded-2xl overflow-hidden border border-[#3E281B] text-[#FBF8F3] group cartify-card-shadow">
                <img
                  src={cat.image}
                  alt={cat.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full h-full object-cover opacity-35 cartify-img-effect"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#160D08]/95 via-[#160D08]/75 to-transparent flex flex-col justify-center px-6 sm:px-8">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4A359]">
                    CARTIFY AISLE
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                    {cat.name}
                  </h2>
                  <p className="text-xs text-[#D6C4B0]/80 mt-0.5">
                    {cat.tagline}
                  </p>
                </div>
              </div>

              {/* 6 Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] overflow-hidden flex flex-col justify-between group cartify-card-shadow"
                  >
                    <div>
                      <div
                        onClick={() => setQuickViewProduct(item)}
                        className="relative aspect-[4/3] overflow-hidden bg-[#1A0F09] cursor-pointer"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMG;
                          }}
                          className="w-full h-full object-cover cartify-img-effect"
                        />
                        <span className="absolute top-2.5 right-2.5 h-8 w-8 rounded-full bg-[#1F130C]/85 text-[#F3D299] border border-[#4A3020] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                          <Eye size={14} />
                        </span>
                      </div>
                      <div
                        onClick={() => setQuickViewProduct(item)}
                        className="p-4 cursor-pointer"
                      >
                        <p className="text-[10px] uppercase tracking-widest text-[#D4A359] font-semibold">
                          {item.category}
                        </p>
                        <h3 className="font-serif text-base font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors mt-1">
                          {item.name}
                        </h3>
                        <p className="text-xs text-[#D6C4B0]/75 mt-1">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-[#332015]/70">
                      <span className="text-sm font-bold text-[#FBF8F3]">
                        ৳{item.price.toLocaleString()}
                      </span>
                      <button
                        onClick={() => onAddToCart(item)}
                        aria-label={`Add ${item.name} to cart`}
                        className="h-9 w-9 rounded-xl cartify-btn-gold flex items-center justify-center cursor-pointer"
                      >
                        <Plus size={17} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Product Quick View Modal */}
      {quickViewProduct && (
        <div
          onClick={() => setQuickViewProduct(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 animate-gallery-slide"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#4A3020] overflow-hidden grid grid-cols-1 sm:grid-cols-2 cartify-card-shadow relative"
          >
            <button
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close quick view"
              className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-[#1A0F09]/90 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X size={16} />
            </button>

            <div className="aspect-square sm:aspect-auto bg-[#1A0F09] overflow-hidden">
              <img
                src={quickViewProduct.image}
                alt={quickViewProduct.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
                  {quickViewProduct.category}
                </p>
                <h3 className="font-serif text-2xl font-bold text-[#FBF8F3]">
                  {quickViewProduct.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#E6D7C3]/85 leading-relaxed">
                  {quickViewProduct.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#382317] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-[#D6C4B0]/75">Price</span>
                  <span className="text-lg font-bold text-[#F3D299]">
                    ৳{quickViewProduct.price.toLocaleString()}
                  </span>
                </div>

                <button
                  onClick={() => {
                    onAddToCart(quickViewProduct);
                    setQuickViewProduct(null);
                  }}
                  className="w-full py-3 rounded-xl cartify-btn-gold text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <ShoppingBag size={15} />
                  <span>Add to cart</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
