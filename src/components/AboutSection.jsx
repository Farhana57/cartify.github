import React from "react";
import { ShieldCheck, Sparkles, Truck } from "lucide-react";

export default function AboutSection({ darkMode }) {
  const highlights = [
    {
      icon: Sparkles,
      title: "Curated Quality",
      desc: "Every item vetted for design & durability",
    },
    {
      icon: ShieldCheck,
      title: "100% Authentic",
      desc: "Direct sourcing from trusted brands",
    },
    {
      icon: Truck,
      title: "Express Delivery",
      desc: "Fast doorstep shipping nationwide",
    },
  ];

  return (
    <section
      id="about"
      className={`py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        darkMode ? "bg-[#180F0A]" : "bg-[#FBF8F3]"
      }`}
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        {/* Left Image */}
        <div className="relative">
          <div className="rounded-3xl overflow-hidden shadow-xl border border-[#D4A359]/30">
            <img
              src="https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=900&q=80"
              alt="Cartify Boutique Experience"
              className="w-full h-[340px] sm:h-[400px] object-cover"
            />
          </div>
          <div className="hidden sm:block absolute -bottom-5 -right-5 bg-[#2B1A11] text-[#FBF8F3] px-6 py-4 rounded-2xl border border-[#D4A359]/40 shadow-xl">
            <p className="font-serif text-2xl font-bold text-[#D4A359]">10k+</p>
            <p className="text-xs text-[#E6D7C3]/80">Happy Customers</p>
          </div>
        </div>

        {/* Right Copy */}
        <div>
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#D4A359]">
            OUR STORY & PROMISE
          </p>
          <h2
            className={`font-serif text-3xl sm:text-4xl font-bold mt-2 leading-tight ${
              darkMode ? "text-[#FBF8F3]" : "text-[#2A1910]"
            }`}
          >
            Thoughtful curation.{" "}
            <span className="italic font-normal text-[#D4A359]">
              Everyday luxury.
            </span>
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base leading-relaxed ${
              darkMode ? "text-[#D6C4B0]/80" : "text-[#5C4332]"
            }`}
          >
            Cartify brings together the finest products across technology,
            fashion, skincare, gourmet treats, and home living under one roof.
            We believe online shopping should feel personal, reliable, and
            inspiring—every single time you unbox an order.
          </p>

          {/* 3 Feature Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-[#D4A359]/25">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title}>
                  <div className="w-9 h-9 rounded-lg bg-[#D4A359]/15 text-[#D4A359] flex items-center justify-center mb-2">
                    <Icon size={18} />
                  </div>
                  <h4
                    className={`text-sm font-bold ${
                      darkMode ? "text-[#FBF8F3]" : "text-[#2A1910]"
                    }`}
                  >
                    {item.title}
                  </h4>
                  <p
                    className={`text-xs mt-0.5 ${
                      darkMode ? "text-[#D6C4B0]/70" : "text-[#6E5341]"
                    }`}
                  >
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <a
            href="#products"
            className="inline-block mt-8 px-6 py-2.5 rounded-full bg-[#D4A359] hover:bg-[#c29147] text-[#1F130C] text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Explore Our Store
          </a>
        </div>
      </div>
    </section>
  );
}
