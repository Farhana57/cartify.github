import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Copy, Check } from "lucide-react";

export default function LocationPage({ darkMode = true, onShowToast }) {
  const [selectedZone, setSelectedZone] = useState("Zindabazar");
  const [copied, setCopied] = useState(false);

  const zones = {
    Zindabazar: "Estimated local dispatch: 30–45 mins",
    Amberkhana: "Estimated local dispatch: 40–55 mins",
    Uposhohor: "Estimated local dispatch: 45–60 mins",
    Shibganj: "Estimated local dispatch: 40–55 mins",
    Tilagor: "Estimated local dispatch: 50–70 mins",
  };

  const addressText = "Zindabazar, Sylhet 3100, Bangladesh";

  const handleCopy = () => {
    navigator.clipboard?.writeText(addressText);
    setCopied(true);
    onShowToast?.("Store address copied to clipboard.");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12 animate-gallery-slide">
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
          COME SAY HELLO
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold">
          Find our <span className="italic text-[#D4A359]">hub</span>
        </h1>
        <p
          className={`text-sm max-w-xl transition-colors ${
            darkMode ? "text-[#D6C4B0]/80" : "text-[#4A3224]"
          }`}
        >
          Based in Zindabazar, Sylhet. Check local dispatch estimates or copy
          our address below.
        </p>
      </div>

      {/* Address & Map Card */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 space-y-4 cartify-card-shadow">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            CARTIFY HUB
          </p>
          <h2 className="font-serif text-2xl font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
            Curated picks, close to home.
          </h2>
          <div className="flex items-start gap-2.5 text-sm text-[#E6D7C3]">
            <MapPin className="text-[#D4A359] shrink-0 mt-1" size={18} />
            <span>{addressText}</span>
          </div>
          <p className="text-xs text-[#E6D7C3]/75">
            Open daily: 10:00 AM – 10:00 PM • Phone: +880 1759-945057
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://maps.google.com/?q=Zindabazar,Sylhet"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl cartify-btn-gold text-xs font-semibold inline-flex items-center justify-center"
            >
              Open in Google Maps
            </a>
            <button
              onClick={handleCopy}
              className="px-4 py-2.5 rounded-xl cartify-btn-outline text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? "Copied" : "Copy address"}</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#24150D] border border-[#382317] overflow-hidden min-h-[260px] cartify-card-shadow">
          <iframe
            title="Cartify Sylhet Location"
            src="https://www.openstreetmap.org/export/embed.html?bbox=91.860%2C24.885%2C91.880%2C24.900&layer=mapnik"
            className="w-full h-full min-h-[260px] border-0 opacity-90"
          />
        </div>
      </div>

      {/* Zone Selector */}
      <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 space-y-4 cartify-card-shadow">
        <h3 className="font-serif text-xl font-bold">
          Check local area <span className="italic text-[#D4A359]">window</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {Object.keys(zones).map((zone) => {
            const isActive = selectedZone === zone;
            return (
              <button
                key={zone}
                onClick={() => setSelectedZone(zone)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                  isActive
                    ? "cartify-btn-gold"
                    : "cartify-btn-outline text-[#E6D7C3]"
                }`}
              >
                {zone}
              </button>
            );
          })}
        </div>
        <p className="text-xs text-[#F3D299] font-medium">
          {zones[selectedZone]}
        </p>
      </div>

      {/* Quick Page Directory */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
        {[
          { label: "Home", sub: "Our main storefront", to: "/" },
          { label: "Shop", sub: "Browse all items", to: "/shop" },
          { label: "Offers", sub: "Current deals", to: "/offers" },
          { label: "FAQ", sub: "Helpful answers", to: "/faq" },
        ].map((box) => (
          <Link
            key={box.label}
            to={box.to}
            className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-4 hover:border-[#D4A359] transition-colors cartify-card-shadow"
          >
            <p className="font-serif text-base font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
              {box.label} →
            </p>
            <p className="text-[#E6D7C3]/75 mt-0.5">{box.sub}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
