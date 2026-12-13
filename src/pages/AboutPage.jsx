import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { FALLBACK_IMG } from "../data/storeData";

const ABOUT_SLIDES = [
  {
    id: "ab-1",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1000&q=80",
    alt: "Cartify storefront curation space",
    caption: "Curated aisles & warm studio care",
  },
  {
    id: "ab-2",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80",
    alt: "Everyday essentials display",
    caption: "Thoughtful picks across every category",
  },
  {
    id: "ab-3",
    image:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80",
    alt: "Warm home & lifestyle studio",
    caption: "Designed for calm, modern routines",
  },
];

const DAY_TIMELINE = [
  {
    time: "10:00 AM",
    title: "Doors open",
    desc: "Fresh stock is checked and morning picks are lined up at the counter.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
    alt: "Storefront opening with curated items",
  },
  {
    time: "12:30 PM",
    title: "Midday dispatch",
    desc: "Early orders are packed carefully and queued for smooth local delivery.",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=800&q=80",
    alt: "Orders packed and ready for dispatch",
  },
  {
    time: "04:00 PM",
    title: "Afternoon restock",
    desc: "Fast-moving tech, skincare, and home essentials are replenished.",
    image:
      "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=800&q=80",
    alt: "Afternoon skincare and lifestyle restock",
  },
  {
    time: "07:30 PM",
    title: "Evening highlights",
    desc: "Popular bundles, gift picks, and new arrivals take the spotlight.",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80",
    alt: "Evening lifestyle and home picks",
  },
  {
    time: "10:00 PM",
    title: "Last box",
    desc: "Final evening orders are wrapped and the storefront rests for tomorrow.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
    alt: "Final order packed at closing time",
  },
];

function CountUp({ end, suffix = "", duration = 1200 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const totalSteps = 30;
    const stepTime = Math.max(20, Math.floor(duration / totalSteps));
    const increment = end / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [end, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function AboutPage({ darkMode = true }) {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % ABOUT_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentSlide = ABOUT_SLIDES[slideIdx];

  const handlePrev = () => {
    setSlideIdx(
      (prev) => (prev - 1 + ABOUT_SLIDES.length) % ABOUT_SLIDES.length
    );
  };

  const handleNext = () => {
    setSlideIdx((prev) => (prev + 1) % ABOUT_SLIDES.length);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16 animate-gallery-slide">
      {/* Story Split with 3-Image Auto Slide & Rotating SVG Badge */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="relative rounded-2xl overflow-hidden border border-[#3B2619] bg-[#24150D] text-[#FBF8F3] group cartify-card-shadow">
          {/* Rotating Circular SVG Badge on Top-Right */}
          <div className="absolute top-4 right-4 z-10 h-24 w-24 rounded-full bg-[#24150D]/95 border border-[#D4A359]/65 shadow-xl flex items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="w-full h-full animate-cartify-badge"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="cartifyAboutBadgePath"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                fill="#D4A359"
                fontSize="8.2"
                fontWeight="700"
                letterSpacing="2.3"
              >
                <textPath href="#cartifyAboutBadgePath" startOffset="0%">
                  CURATED DAILY • QUALITY PICKS • CARTIFY •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <svg
                viewBox="0 0 44 44"
                className="h-11 w-11"
                aria-hidden="true"
              >
                <circle
                  cx="22"
                  cy="22"
                  r="19"
                  fill="#D4A359"
                  stroke="#F3D299"
                  strokeWidth="1.5"
                />
                <text
                  x="22"
                  y="27"
                  textAnchor="middle"
                  fill="#1F130C"
                  fontSize="15"
                  fontWeight="800"
                  fontFamily="Georgia, serif"
                >
                  C
                </text>
              </svg>
            </div>
          </div>

          <div key={currentSlide.id} className="animate-hero-slide">
            <img
              src={currentSlide.image}
              alt={currentSlide.alt}
              onError={(e) => {
                e.currentTarget.src = FALLBACK_IMG;
              }}
              className="w-full h-[380px] object-cover cartify-img-effect"
            />
          </div>

          {/* Slide Arrows */}
          <button
            onClick={handlePrev}
            aria-label="Previous story image"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#1F130C]/80 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] flex items-center justify-center transition-all cursor-pointer shadow-md"
          >
            <ChevronLeft size={17} />
          </button>
          <button
            onClick={handleNext}
            aria-label="Next story image"
            className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#1F130C]/80 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] flex items-center justify-center transition-all cursor-pointer shadow-md"
          >
            <ChevronRight size={17} />
          </button>

          {/* Caption & 3 Slide Dots */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#120905]/95 via-[#120905]/60 to-transparent p-4 flex items-center justify-between gap-3">
            <p className="text-xs font-medium text-[#F3D299]">
              {currentSlide.caption}
            </p>
            <div className="flex items-center gap-2">
              {ABOUT_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  onClick={() => setSlideIdx(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    slideIdx === idx
                      ? "w-6 bg-[#D4A359]"
                      : "w-2 bg-[#E6D7C3]/45 hover:bg-[#E6D7C3]/80"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            OUR STORY
          </p>
          <h1 className="font-serif text-4xl font-bold leading-tight">
            Not just products.{" "}
            <span className="italic text-[#D4A359]">Everyday</span> ease.
          </h1>
          <p
            className={`text-sm leading-relaxed transition-colors ${
              darkMode ? "text-[#E6D7C3]/85" : "text-[#4A3224]"
            }`}
          >
            Cartify started with a simple goal: bring together useful tech,
            wearable fashion, skincare, and home essentials under one calm,
            easy-to-navigate storefront.
          </p>
          <div className="pt-1">
            <Link
              to="/shop"
              className="inline-block px-5 py-2.5 rounded-xl cartify-btn-gold text-xs font-semibold"
            >
              Explore the catalog
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Row with CountUp */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { num: 120, suffix: "+", label: "CURATED ITEMS" },
          { num: 5, suffix: "", label: "CORE CATEGORIES" },
          { num: 7, suffix: "", label: "DAYS A WEEK" },
          { num: 12, suffix: "", label: "HOURS DAILY SERVICE" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 text-center cartify-card-shadow"
          >
            <p className="font-serif text-3xl font-bold text-[#D4A359] group-hover:text-[#F3D299] transition-colors">
              <CountUp end={stat.num} suffix={stat.suffix} />
            </p>
            <p className="text-[11px] uppercase tracking-wider text-[#E6D7C3]/80 mt-1">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          {
            no: "01",
            title: "Quality first",
            desc: "We focus on practical materials, clean build, and reliable everyday use.",
          },
          {
            no: "02",
            title: "Made for sharing",
            desc: "Great picks for gifting, upgrading your desk, or refreshing your room.",
          },
          {
            no: "03",
            title: "People come first",
            desc: "Clear product details and straightforward support from start to finish.",
          },
        ].map((p) => (
          <div
            key={p.no}
            className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 space-y-2 cartify-card-shadow"
          >
            <span className="text-xs font-bold text-[#D4A359]">{p.no}</span>
            <h3 className="font-serif text-xl font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
              {p.title}
            </h3>
            <p className="text-xs text-[#E6D7C3]/80 leading-relaxed">{p.desc}</p>
          </div>
        ))}
      </div>

      {/* Behind the Counter — A Day at Cartify */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            BEHIND THE COUNTER
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold">
            A day at <span className="italic text-[#D4A359]">Cartify</span>
          </h2>
          <p
            className={`text-xs sm:text-sm leading-relaxed transition-colors ${
              darkMode ? "text-[#E6D7C3]/80" : "text-[#4A3224]"
            }`}
          >
            From the first morning shelf to the last packed box, here is how a
            day at our store rolls along.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {DAY_TIMELINE.map((m) => (
            <div
              key={m.time}
              className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] overflow-hidden flex flex-col cartify-card-shadow"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#1A0F09]">
                <img
                  src={m.image}
                  alt={m.alt}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-full h-full object-cover cartify-img-effect"
                />
              </div>
              <div className="p-4 space-y-1.5 flex-1">
                <p className="text-xs font-bold text-[#D4A359]">{m.time}</p>
                <h4 className="font-serif text-base font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
                  {m.title}
                </h4>
                <p className="text-xs text-[#E6D7C3]/80 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
