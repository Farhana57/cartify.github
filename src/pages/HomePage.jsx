import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Star,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
  Eye,
  ShoppingBag,
  Heart,
} from "lucide-react";
import { CATEGORIES, PRODUCTS, FALLBACK_IMG } from "../data/storeData";

const HERO_SLIDES = [
  {
    id: "h1",
    badge: "EVERYDAY FINDS, CURATED FOR YOU",
    titlePrefix: "Fresh picks for",
    titleHighlight: "every",
    titleSuffix: "lifestyle.",
    subtitle:
      "Shop electronics, fashion, skincare, home essentials, and accessories in one clean, reliable store.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    alt: "Cartify curated storefront showcase",
  },
  {
    id: "h2",
    badge: "AUDIO & SMART GEAR",
    titlePrefix: "Crisp sound &",
    titleHighlight: "smart",
    titleSuffix: "workspaces.",
    subtitle:
      "Upgrade your daily desk and travel setup with wireless headphones, smartwatches, and portable audio.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80",
    alt: "Wireless headphones and tech gear",
  },
  {
    id: "h3",
    badge: "DAILY WEAR & CARE",
    titlePrefix: "Effortless",
    titleHighlight: "style",
    titleSuffix: "& calm rituals.",
    subtitle:
      "Discover breathable cotton layers, everyday carry pieces, and gentle skincare for morning to night.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80",
    alt: "Minimalist watch and lifestyle essentials",
  },
  {
    id: "h4",
    badge: "WARM HOME LIVING",
    titlePrefix: "Cozy accents for",
    titleHighlight: "modern",
    titleSuffix: "rooms.",
    subtitle:
      "Bring warm ambient lighting, stoneware mugs, and thoughtful tabletop pieces into your space.",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
    alt: "Warm interior lighting and home living decor",
  },
];

const STORY_SLIDES = [
  {
    id: "st-1",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
    alt: "Cartify curation studio and daily picks",
    caption: "Handpicked aisles & calm daily care",
  },
  {
    id: "st-2",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80",
    alt: "Clean skincare and lifestyle selection",
    caption: "Quality-checked formulas & essentials",
  },
  {
    id: "st-3",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=80",
    alt: "Warm ceramic living essentials",
    caption: "Thoughtful pieces for modern spaces",
  },
];

export default function HomePage({
  darkMode = true,
  products = PRODUCTS,
  wishlistItems = [],
  onToggleWishlist,
  onAddToCart,
  onOpenFeedback,
  reviews = [],
}) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [storyIndex, setStoryIndex] = useState(0);
  const [selectedCat, setSelectedCat] = useState("all");
  const [search, setSearch] = useState("");
  const [copiedCode, setCopiedCode] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const storyTimer = setInterval(() => {
      setStoryIndex((prev) => (prev + 1) % STORY_SLIDES.length);
    }, 4000);
    return () => clearInterval(storyTimer);
  }, []);

  const currentSlide = HERO_SLIDES[heroIndex];
  const currentStorySlide = STORY_SLIDES[storyIndex];

  const handlePrevSlide = () => {
    setHeroIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNextSlide = () => {
    setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrevStory = () => {
    setStoryIndex(
      (prev) => (prev - 1 + STORY_SLIDES.length) % STORY_SLIDES.length
    );
  };

  const handleNextStory = () => {
    setStoryIndex((prev) => (prev + 1) % STORY_SLIDES.length);
  };

  const filteredProducts = products
    .filter((item) => {
      const matchesCat =
        selectedCat === "all" || item.category === selectedCat;
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.category.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    })
    .slice(0, 8);

  const handleCopyCode = () => {
    navigator.clipboard?.writeText("CARTIFY10");
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  return (
    <div>
      {/* Hero 4-Image Slide Banner */}
      <section className="relative bg-[#1A100A] text-[#FBF8F3] overflow-hidden group">
        <div
          key={currentSlide.id}
          className="relative h-[470px] sm:h-[530px] w-full animate-hero-slide"
        >
          <img
            src={currentSlide.image}
            alt={currentSlide.alt}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMG;
            }}
            className="w-full h-full object-cover opacity-50 cartify-img-effect"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#120905]/98 via-[#120905]/82 to-[#120905]/35 flex items-center">
            <div className="max-w-7xl mx-auto w-full px-11 sm:px-6 lg:px-8">
              <div className="max-w-xl space-y-4">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4A359] font-semibold">
                  {currentSlide.badge}
                </p>
                <h1 className="font-serif text-4xl sm:text-5xl font-bold leading-tight text-[#FBF8F3]">
                  {currentSlide.titlePrefix}{" "}
                  <span className="italic text-[#E5B66C]">
                    {currentSlide.titleHighlight}
                  </span>{" "}
                  {currentSlide.titleSuffix}
                </h1>
                <p className="text-sm sm:text-base text-[#EFE3D2] leading-relaxed">
                  {currentSlide.subtitle}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    to="/shop"
                    className="px-6 py-3 rounded-xl cartify-btn-gold text-sm font-semibold inline-flex items-center justify-center"
                  >
                    Shop all products
                  </Link>
                  <Link
                    to="/offers"
                    className="px-6 py-3 rounded-xl cartify-btn-outline text-sm font-semibold inline-flex items-center justify-center"
                  >
                    View offers
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prev / Next Slide Controls */}
        <button
          onClick={handlePrevSlide}
          aria-label="Previous hero slide"
          className="flex z-20 left-2 sm:left-4 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#1F130C]/85 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] items-center justify-center transition-all cursor-pointer shadow-lg absolute"
        >
          <ChevronLeft size={19} />
        </button>
        <button
          onClick={handleNextSlide}
          aria-label="Next hero slide"
          className="flex z-20 right-2 sm:right-4 top-1/2 -translate-y-1/2 h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-[#1F130C]/85 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] items-center justify-center transition-all cursor-pointer shadow-lg absolute"
        >
          <ChevronRight size={19} />
        </button>

        {/* 4 Slide Indicators */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setHeroIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                heroIndex === idx
                  ? "w-8 bg-[#D4A359] shadow-[0_0_12px_rgba(212,163,89,0.8)]"
                  : "w-2.5 bg-[#E6D7C3]/40 hover:bg-[#E6D7C3]/75"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Browse Categories + Search */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            BROWSE CATEGORIES
          </p>
          <h2 className="font-serif text-3xl font-bold mt-1">
            Pick your favourite{" "}
            <span className="italic text-[#D4A359]">aisle</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CATEGORIES.map((cat) => {
            const active = selectedCat === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`group text-left rounded-2xl overflow-hidden border cartify-card-shadow cursor-pointer ${
                  active
                    ? "border-[#D4A359] ring-2 ring-[#D4A359]/45"
                    : "border-[#3A2519] hover:border-[#D4A359]"
                }`}
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#26170F]">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMG;
                    }}
                    className="w-full h-full object-cover cartify-img-effect"
                  />
                </div>
                <div className="p-2.5 bg-[#24150D] transition-colors group-hover:bg-[#2E1B11]">
                  <p className="text-xs font-semibold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors truncate">
                    {cat.name}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="max-w-xl mx-auto mt-8 relative">
          <Search
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#B89F82]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search electronics, fashion, skincare, home..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#24150D] border border-[#3E281B] text-sm text-[#FBF8F3] placeholder-[#A89074] focus:outline-none focus:border-[#D4A359] shadow-md"
          />
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
              CURATED SELECTION
            </p>
            <h2 className="font-serif text-3xl font-bold mt-1">
              Made for your{" "}
              <span className="italic text-[#D4A359]">everyday</span>
            </h2>
          </div>
          <Link
            to="/shop"
            className="px-4 py-2 rounded-xl cartify-btn-outline text-xs font-semibold inline-flex items-center gap-1"
          >
            View all products →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((item) => {
            const isWishlisted = wishlistItems.some((w) => w.id === item.id);
            return (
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
                    <p className="text-xs text-[#D6C4B0]/75 mt-1 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-2 flex items-center justify-between border-t border-[#332015]/70">
                  <span className="text-sm font-bold text-[#FBF8F3]">
                    ৳{item.price.toLocaleString()}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleWishlist?.(item)}
                      aria-label={`Save ${item.name} to wishlist`}
                      className="h-9 w-9 rounded-xl bg-[#1A0F09] hover:bg-[#331E13] border border-[#3E281B] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <Heart
                        size={16}
                        className={
                          isWishlisted
                            ? "text-[#D4A359] fill-[#D4A359]"
                            : "text-[#D6C4B0]"
                        }
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      aria-label={`Add ${item.name} to cart`}
                      className="h-9 w-9 rounded-xl cartify-btn-gold flex items-center justify-center cursor-pointer"
                    >
                      <Plus size={17} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Brand Story Split with 3-Image Auto Slide (AboutPage style) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="relative rounded-2xl overflow-hidden border border-[#3B2619] bg-[#24150D] text-[#FBF8F3] group cartify-card-shadow">
            <div key={currentStorySlide.id} className="animate-hero-slide">
              <img
                src={currentStorySlide.image}
                alt={currentStorySlide.alt}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
                className="w-full h-[360px] object-cover cartify-img-effect"
              />
            </div>

            {/* Prev / Next Arrows */}
            <button
              onClick={handlePrevStory}
              aria-label="Previous story slide"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#1F130C]/80 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] flex items-center justify-center transition-all cursor-pointer shadow-md"
            >
              <ChevronLeft size={17} />
            </button>
            <button
              onClick={handleNextStory}
              aria-label="Next story slide"
              className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-10 sm:w-9 rounded-full bg-[#1F130C]/80 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] flex items-center justify-center transition-all cursor-pointer shadow-md"
            >
              <ChevronRight size={17} />
            </button>

            {/* Caption & 3 Slide Dots */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120905]/95 via-[#120905]/60 to-transparent p-4 flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-[#F3D299]">
                {currentStorySlide.caption}
              </p>
              <div className="flex items-center gap-2">
                {STORY_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setStoryIndex(idx)}
                    aria-label={`Show story slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      storyIndex === idx
                        ? "w-6 bg-[#D4A359]"
                        : "w-2 bg-[#E6D7C3]/45 hover:bg-[#E6D7C3]/80"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold leading-snug">
              Simple <span className="italic text-[#D4A359]">essentials.</span>{" "}
              Smart choices.
            </h2>
            <p
              className={`text-sm leading-relaxed transition-colors ${
                darkMode ? "text-[#D6C4B0]/85" : "text-[#4A3224]"
              }`}
            >
              We believe everyday shopping should feel effortless. Cartify brings
              together dependable gadgets, comfortable apparel, skincare, and
              warm home accents without clutter.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#382317] text-xs">
              <div>
                <p className="font-bold">Handpicked</p>
                <p
                  className={`mt-0.5 ${
                    darkMode ? "text-[#D6C4B0]/70" : "text-[#5C4131]"
                  }`}
                >
                  Quality-checked across categories.
                </p>
              </div>
              <div>
                <p className="font-bold">Fair value</p>
                <p
                  className={`mt-0.5 ${
                    darkMode ? "text-[#D6C4B0]/70" : "text-[#5C4131]"
                  }`}
                >
                  Transparent pricing & bundles.
                </p>
              </div>
              <div>
                <p className="font-bold">Fast support</p>
                <p
                  className={`mt-0.5 ${
                    darkMode ? "text-[#D6C4B0]/70" : "text-[#5C4131]"
                  }`}
                >
                  Helpful assistance every day.
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-block px-5 py-2.5 rounded-xl cartify-btn-gold text-xs font-semibold"
              >
                Get to know us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Offer Banner */}
      <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-[#2A1910] text-[#FBF8F3] border border-[#4A3020] p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 cartify-card-shadow">
          <div className="space-y-1.5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
              A WARMER START WITH CARTIFY
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold">
              Make room for something{" "}
              <span className="italic text-[#D4A359]">new.</span>
            </h3>
            <p className="text-xs sm:text-sm text-[#D6C4B0]/80">
              Enjoy 10% off on orders above ৳2,000 using code{" "}
              <span className="font-semibold text-[#FBF8F3]">CARTIFY10</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCopyCode}
              className="px-4 py-2.5 rounded-xl border border-dashed border-[#D4A359] bg-[#1E120C] hover:bg-[#2B1A11] text-xs font-bold tracking-wider text-[#D4A359] flex items-center gap-2 cursor-pointer transition-colors"
            >
              <span>CARTIFY10</span>
              {copiedCode ? <Check size={14} /> : <Copy size={14} />}
            </button>
            <Link
              to="/shop"
              className="px-5 py-2.5 rounded-xl cartify-btn-gold text-xs font-semibold"
            >
              Shop the store →
            </Link>
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
              A NOTE FROM OUR SHOPPERS
            </p>
            <h2 className="font-serif text-3xl font-bold mt-1">
              Real <span className="italic text-[#D4A359]">stories,</span> shared
            </h2>
          </div>
          <button
            onClick={onOpenFeedback}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
              darkMode
                ? "cartify-btn-outline"
                : "border border-[#CBB69C] bg-[#F3E9DC] hover:border-[#8C6438] text-[#24150D] shadow-sm"
            }`}
          >
            Leave your feedback
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 flex flex-col justify-between cartify-card-shadow"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D4A359] mb-3">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                <p className="text-sm text-[#E6D7C3]/90 leading-relaxed">
                  “{rev.quote}”
                </p>
              </div>
              <div className="mt-5 pt-3 border-t border-[#332015] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#FBF8F3]">
                  — {rev.author}
                </span>
                <span className="text-[#D4A359]">{rev.item}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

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

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist?.(quickViewProduct)}
                    aria-label={`Save ${quickViewProduct.name} to wishlist`}
                    className="h-11 px-3.5 rounded-xl bg-[#1A0F09] hover:bg-[#331E13] border border-[#4A3020] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Heart
                      size={17}
                      className={
                        wishlistItems.some((w) => w.id === quickViewProduct.id)
                          ? "text-[#D4A359] fill-[#D4A359]"
                          : "text-[#D6C4B0]"
                      }
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(quickViewProduct);
                      setQuickViewProduct(null);
                    }}
                    className="flex-1 py-3 rounded-xl cartify-btn-gold text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingBag size={15} />
                    <span>Add to cart</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
