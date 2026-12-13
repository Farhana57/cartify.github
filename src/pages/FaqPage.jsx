import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Minus, Search, HelpCircle } from "lucide-react";
import { FAQS } from "../data/storeData";

export default function FaqPage({ darkMode = true }) {
  const [openIndex, setOpenIndex] = useState(0);
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const filteredFaqs = FAQS.filter(
    (item) =>
      !normalizedQuery ||
      item.q.toLowerCase().includes(normalizedQuery) ||
      item.a.toLowerCase().includes(normalizedQuery)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12 animate-gallery-slide">
      {/* Header + Live Search */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            GOOD TO KNOW
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold">
            Frequently asked{" "}
            <span className="italic text-[#D4A359]">questions</span>
          </h1>
          <p
            className={`text-sm max-w-xl transition-colors ${
              darkMode ? "text-[#D6C4B0]/80" : "text-[#4A3224]"
            }`}
          >
            Quick answers to common questions about ordering, categories, and
            Cartify.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search
            size={16}
            className={`absolute left-3.5 top-1/2 -translate-y-1/2 ${
              darkMode ? "text-[#B89F82]" : "text-[#6E4F3B]"
            }`}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpenIndex(0);
            }}
            placeholder="Search a question..."
            className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-xs focus:outline-none focus:border-[#D4A359] shadow-md transition-colors ${
              darkMode
                ? "bg-[#24150D] border-[#3E281B] text-[#FBF8F3] placeholder-[#A89074]"
                : "bg-white border-[#CBB69C] text-[#24150D] placeholder-[#7D5E49]"
            }`}
          />
        </div>
      </div>

      {/* Help Desk Card + Accordion List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 space-y-4 cartify-card-shadow">
          <div className="h-10 w-10 rounded-xl bg-[#362216] text-[#D4A359] flex items-center justify-center border border-[#4A3020]">
            <HelpCircle size={19} />
          </div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            CARTIFY HELP DESK
          </p>
          <h2 className="font-serif text-2xl font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
            Still curious?
          </h2>
          <p className="text-xs text-[#E6D7C3]/80 leading-relaxed">
            Send us a message and we&apos;ll help with product picks, bundles,
            and store info.
          </p>
          <div className="pt-1 flex flex-wrap gap-2.5">
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-xl cartify-btn-gold text-xs font-semibold inline-flex items-center justify-center"
            >
              Contact Cartify
            </Link>
            <Link
              to="/shop"
              className="px-4 py-2.5 rounded-xl cartify-btn-outline text-xs font-semibold inline-flex items-center justify-center"
            >
              Browse shop
            </Link>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 text-xs text-[#E6D7C3]/80 cartify-card-shadow">
              No matching questions found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredFaqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={faq.q}
                  className={`group rounded-2xl bg-[#24150D] text-[#FBF8F3] border overflow-hidden cartify-card-shadow ${
                    isOpen ? "border-[#D4A359]/75" : "border-[#382317]"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer transition-colors hover:bg-[#2C1A10]"
                  >
                    <span className="font-serif text-base font-bold text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
                      {faq.q}
                    </span>
                    <span
                      className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                        isOpen
                          ? "cartify-btn-gold"
                          : "bg-[#362216] text-[#D4A359] group-hover:bg-[#462D1E]"
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-[#E6D7C3]/90 leading-relaxed border-t border-[#332015] pt-3 animate-gallery-slide">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
