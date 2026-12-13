import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Copy, Check } from "lucide-react";
import { OFFERS, FALLBACK_IMG } from "../data/storeData";

export default function OffersPage({ darkMode = true }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText("CARTIFY10");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10 animate-gallery-slide">
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
          A LITTLE EXTRA VALUE
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold">
          Offers & <span className="italic text-[#D4A359]">bundles</span>
        </h1>
        <p
          className={`text-sm max-w-xl transition-colors ${
            darkMode ? "text-[#D6C4B0]/80" : "text-[#4A3224]"
          }`}
        >
          Thoughtful deals across everyday essentials, tech, skincare, and
          home picks.
        </p>
      </div>

      {/* Top Welcome Banner */}
      <div className="rounded-2xl bg-[#2A1910] text-[#FBF8F3] border border-[#4A3020] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cartify-card-shadow">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            WELCOME OFFER
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1">
            10% off your first order
          </h2>
          <p className="text-xs sm:text-sm text-[#D6C4B0]/80 mt-1">
            Spend ৳2,000 or more and use code{" "}
            <span className="font-semibold text-[#FBF8F3]">CARTIFY10</span> at
            checkout.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={handleCopy}
            className="px-4 py-2.5 rounded-xl border border-dashed border-[#D4A359] bg-[#1E120C] hover:bg-[#2B1A11] text-xs font-bold tracking-wider text-[#D4A359] flex items-center gap-2 cursor-pointer transition-colors"
          >
            <span>CARTIFY10</span>
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
          <Link
            to="/shop"
            className="px-5 py-3 rounded-xl cartify-btn-gold text-xs font-semibold shrink-0"
          >
            Shop the catalog
          </Link>
        </div>
      </div>

      {/* Offer Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {OFFERS.map((offer) => (
          <div
            key={offer.id}
            className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-5 flex flex-col sm:flex-row gap-5 items-center cartify-card-shadow"
          >
            <div className="w-full sm:w-32 h-32 rounded-xl overflow-hidden bg-[#1A0F09] shrink-0">
              <img
                src={offer.image}
                alt={offer.title}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
                className="w-full h-full object-cover cartify-img-effect"
              />
            </div>
            <div className="flex-1 space-y-2">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#362216] text-[10px] font-semibold tracking-wider text-[#D4A359]">
                {offer.badge}
              </span>
              <h3 className="font-serif text-xl font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
                {offer.title}
              </h3>
              <p className="text-xs text-[#D6C4B0]/80 leading-relaxed">
                {offer.description}
              </p>
              <Link
                to={offer.to}
                className="inline-block pt-1 text-xs font-semibold text-[#D4A359] hover:underline"
              >
                {offer.cta} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
