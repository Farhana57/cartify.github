import React, { useEffect, useState } from "react";
import { Sparkles, Clock, MapPin, Heart } from "lucide-react";

export default function StoreStatusTicker({ darkMode = true }) {
  const [now, setNow] = useState(() => new Date());
  const [locationLabel, setLocationLabel] = useState(
    "Location permission not provided"
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationLabel("Location permission not provided");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(2);
        const lng = pos.coords.longitude.toFixed(2);
        setLocationLabel(`Sylhet Hub (${lat}°N, ${lng}°E)`);
      },
      () => {
        setLocationLabel("Location permission not provided");
      },
      { timeout: 6000 }
    );
  }, []);

  const formattedDateTime = now.toLocaleString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const tickerContent = (
    <div className="flex items-center gap-4 px-6 text-xs sm:text-[13px] font-medium">
      <span className="inline-flex items-center gap-1.5 text-[#D4A359] font-semibold">
        <Sparkles size={14} />
        Cartify
      </span>
      <span className="text-[#8C6438]">•</span>
      <span>Curated picks, thoughtfully made</span>
      <span className="text-[#8C6438]">•</span>
      <span className="inline-flex items-center gap-1.5">
        <Clock size={14} className="text-[#D4A359]" />
        {formattedDateTime}
      </span>
      <span className="text-[#8C6438]">•</span>
      <span className="inline-flex items-center gap-1.5">
        <MapPin size={14} className="text-[#D4A359]" />
        Location: {locationLabel}
      </span>
      <span className="text-[#8C6438]">•</span>
      <span className="inline-flex items-center gap-1.5 text-[#F3D299]">
        <Heart size={13} className="text-[#D4A359]" />
        Thank you for visiting Cartify
      </span>
    </div>
  );

  return (
    <div
      className={`cartify-ticker-wrap w-full overflow-hidden border-t py-3 transition-colors ${
        darkMode
          ? "bg-[#1F130C] text-[#E6D7C3] border-[#332015]"
          : "bg-[#24150D] text-[#FBF8F3] border-[#3E281B]"
      }`}
    >
      <div className="animate-cartify-ticker">
        {tickerContent}
        {tickerContent}
      </div>
    </div>
  );
}
