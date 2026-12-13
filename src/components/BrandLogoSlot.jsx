import React from "react";

export default function BrandLogoSlot() {
  return (
    <div className="flex items-center gap-2.5 group cursor-pointer select-none">
      {/* আপনার লোগো বসাতে নিচের div এর ভেতরে <img src="/logo.png" alt="Cartify" className="w-10 h-10 object-contain" /> দিন */}
      <div
        title="Add your custom logo here"
        className="w-10 h-10 rounded-full border border-dashed border-[#D4A359] bg-[#D4A359]/10 flex flex-col items-center justify-center text-[#D4A359] transition-transform duration-300 group-hover:scale-105 shrink-0"
      >
        <span className="text-[9px] font-bold tracking-wider uppercase leading-none">
          LOGO
        </span>
      </div>

      <div className="flex flex-col">
        <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#FBF8F3] leading-none">
          Cartify<span className="text-[#D4A359]">.</span>
        </span>
        <span className="text-[9px] uppercase tracking-[0.22em] text-[#D4A359]/80 mt-0.5">
          All-In-One Store
        </span>
      </div>
    </div>
  );
}
