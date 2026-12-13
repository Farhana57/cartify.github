import React, { useEffect, useState } from "react";
import { X, Star } from "lucide-react";
import { PRODUCTS } from "../data/storeData";

const QUICK_TAGS = [
  "Fast delivery",
  "Great quality",
  "Thoughtful packaging",
  "Smooth checkout",
];

export default function FeedbackModal({ isOpen, onClose, onAddReview }) {
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);
  const [selectedItem, setSelectedItem] = useState(
    PRODUCTS[0]?.name || "Cartify Picks"
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAppendTag = (tag) => {
    setText((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return tag;
      if (trimmed.toLowerCase().includes(tag.toLowerCase())) return prev;
      return `${trimmed} — ${tag.toLowerCase()}.`;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    onAddReview({
      id: Date.now(),
      author: name.trim(),
      role: "Verified Customer",
      rating,
      item: selectedItem,
      quote: text.trim(),
    });
    setName("");
    setText("");
    setRating(5);
    setSelectedItem(PRODUCTS[0]?.name || "Cartify Picks");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
      />
      <div className="relative z-10 w-full max-w-md rounded-3xl bg-[#23150E] border border-[#4A3020] p-6 sm:p-8 text-[#FBF8F3] shadow-2xl animate-gallery-slide">
        <button
          onClick={onClose}
          aria-label="Close feedback modal"
          className="absolute top-5 right-5 text-[#D6C4B0] hover:text-[#D4A359] cursor-pointer"
        >
          <X size={20} />
        </button>

        <h3 className="font-serif text-2xl font-bold text-[#D4A359]">
          Share Your Experience
        </h3>
        <p className="text-xs text-[#D6C4B0]/75 mt-1">
          Tell us what you loved about shopping at Cartify.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Rating
              </label>
              <div className="flex gap-1.5 py-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    type="button"
                    key={star}
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5 stars`}
                    className="cursor-pointer"
                  >
                    <Star
                      size={20}
                      className="text-[#D4A359]"
                      fill={star <= rating ? "#D4A359" : "none"}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5">
                Item Reviewed
              </label>
              <select
                value={selectedItem}
                onChange={(e) => setSelectedItem(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-[#180F0A] border border-[#3E271A] text-xs text-[#FBF8F3] outline-none focus:border-[#D4A359] cursor-pointer"
              >
                {PRODUCTS.slice(0, 12).map((prod) => (
                  <option key={prod.id} value={prod.name}>
                    {prod.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Your Name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#180F0A] border border-[#3E271A] text-sm text-[#FBF8F3] placeholder-[#8A705A] outline-none focus:border-[#D4A359]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5">
              Your Review
            </label>
            <div className="flex flex-wrap gap-1.5 mb-2">
              {QUICK_TAGS.map((tag) => (
                <button
                  type="button"
                  key={tag}
                  onClick={() => handleAppendTag(tag)}
                  className="px-2.5 py-1 rounded-lg bg-[#2E1B11] hover:bg-[#3A2316] border border-[#4A3020] text-[11px] text-[#E6D7C3] cursor-pointer transition-colors"
                >
                  + {tag}
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              required
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Write your thoughts..."
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#180F0A] border border-[#3E271A] text-sm text-[#FBF8F3] placeholder-[#8A705A] outline-none focus:border-[#D4A359]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-[#D4A359] hover:bg-[#c29147] text-[#1F130C] font-bold text-sm transition-colors cursor-pointer"
          >
            Submit Feedback
          </button>
        </form>
      </div>
    </div>
  );
}
