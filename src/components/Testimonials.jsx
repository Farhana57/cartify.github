import React from "react";
import { Star, MessageSquarePlus } from "lucide-react";

export default function Testimonials({
  darkMode,
  testimonials,
  onOpenFeedback,
}) {
  return (
    <section
      id="reviews"
      className={`py-14 px-4 sm:px-6 lg:px-8 transition-colors duration-300 ${
        darkMode ? "bg-[#180F0A]" : "bg-[#FBF8F3]"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            A NOTE FROM OUR SHOPPERS
          </p>
          <h2
            className={`font-serif text-3xl sm:text-4xl font-bold mt-1 ${
              darkMode ? "text-[#FBF8F3]" : "text-[#2A1910]"
            }`}
          >
            Kind words,{" "}
            <span className="italic font-normal text-[#D4A359]">shared</span>
          </h2>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className={`rounded-2xl p-6 border transition-colors ${
                darkMode
                  ? "bg-[#23150E] border-[#382318] text-[#FBF8F3]"
                  : "bg-[#EFE4D6]/70 border-[#E2D2BE] text-[#2A1910]"
              }`}
            >
              <div className="flex items-center gap-1 text-[#D4A359] mb-3">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#D4A359" />
                ))}
              </div>
              <p
                className={`text-sm italic leading-relaxed ${
                  darkMode ? "text-[#E6D7C3]/90" : "text-[#4A3527]"
                }`}
              >
                “{item.text}”
              </p>
              <div className="mt-4 pt-3 border-t border-[#D4A359]/20">
                <p className="text-xs font-bold">{item.name}</p>
                <p className="text-[11px] text-[#D4A359]">{item.role}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Leave Feedback Trigger */}
        <div className="mt-7">
          <button
            onClick={onOpenFeedback}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
              darkMode
                ? "border-[#4A3020] text-[#E6D7C3] hover:border-[#D4A359] hover:text-[#D4A359]"
                : "border-[#CBB49A] text-[#2A1910] hover:border-[#2A1910]"
            }`}
          >
            <MessageSquarePlus size={15} />
            Leave your feedback
          </button>
        </div>
      </div>
    </section>
  );
}
