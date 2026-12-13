import React, { useState } from "react";
import { Copy, Check, ArrowRight } from "lucide-react";

export default function PromoBanner({ darkMode }) {
  const [copied, setCopied] = useState(false);
  const promoCode = "CARTIFY15";

  const handleCopy = () => {
    navigator.clipboard?.writeText(promoCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="offers"
      className={`py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        darkMode ? "bg-[#180F0A]" : "bg-[#FBF8F3]"
      }`}
    >
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl bg-gradient-to-r from-[#26160D] via-[#341F13] to-[#26160D] border border-[#D4A359]/35 px-6 sm:px-12 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          {/* Left Text */}
          <div className="text-center md:text-left">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4A359] font-semibold">
              ✦ LIMITED SEASONAL PRIVILEGE
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FBF8F3] mt-1">
              Make room for{" "}
              <span className="italic font-normal text-[#D4A359]">
                something extraordinary.
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-[#E6D7C3]/80 mt-1.5">
              Enjoy 15% off across all categories on orders above $100.
            </p>
          </div>

          {/* Right Promo Code + Button */}
          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <button
              onClick={handleCopy}
              title="Click to copy promo code"
              className="px-4 py-2.5 rounded-xl border border-dashed border-[#D4A359] bg-[#1A0F09]/80 text-[#D4A359] font-mono text-sm font-bold tracking-wider flex items-center gap-2 hover:bg-[#D4A359]/10 transition-colors cursor-pointer"
            >
              {promoCode}
              {copied ? <Check size={15} /> : <Copy size={15} />}
            </button>

            <a
              href="#products"
              className="px-5 py-2.5 rounded-xl bg-[#FBF8F3] hover:bg-[#D4A359] text-[#1F130C] text-sm font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              Order Now <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
