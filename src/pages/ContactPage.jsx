import React, { useEffect, useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react";
import { FALLBACK_IMG } from "../data/storeData";

const CONTACT_BANNERS = [
  {
    id: "cb-1",
    tag: "DIRECT SUPPORT",
    title: "We’re here to help every day",
    subtitle: "Reach out for order updates, product advice, or custom requests.",
    image:
      "https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=1400&q=80",
    alt: "Customer support and communication desk",
  },
  {
    id: "cb-2",
    tag: "SYLHET STUDIO HUB",
    title: "Visit our Zindabazar space",
    subtitle: "Drop by during store hours for curated picks and personal assistance.",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1400&q=80",
    alt: "Cartify studio counter and team",
  },
  {
    id: "cb-3",
    tag: "BULK & PARTNERSHIPS",
    title: "Curated bundles for teams & gifts",
    subtitle: "Planning corporate gifting or multi-item orders? Let’s connect.",
    image:
      "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1400&q=80",
    alt: "Gift and bundle shopping bags",
  },
];

export default function ContactPage({ darkMode = true, onShowToast }) {
  const [bannerIdx, setBannerIdx] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "General enquiry",
    message: "",
  });
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % CONTACT_BANNERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentBanner = CONTACT_BANNERS[bannerIdx];

  const handlePrevBanner = () => {
    setBannerIdx(
      (prev) => (prev - 1 + CONTACT_BANNERS.length) % CONTACT_BANNERS.length
    );
  };

  const handleNextBanner = () => {
    setBannerIdx((prev) => (prev + 1) % CONTACT_BANNERS.length);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", topic: "General enquiry", message: "" });
    onShowToast?.("Message sent to Cartify support!");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12 animate-gallery-slide">
      {/* Page Header */}
      <div className="space-y-3">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
          WE&apos;D LOVE TO HEAR FROM YOU
        </p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold">
          Contact <span className="italic text-[#D4A359]">Cartify</span>
        </h1>
        <p
          className={`text-sm max-w-xl transition-colors ${
            darkMode ? "text-[#D6C4B0]/80" : "text-[#4A3224]"
          }`}
        >
          Questions about products, bulk orders, or availability? Send us a
          note.
        </p>
      </div>

      {/* 3-Image Sliding Contact Banner */}
      <section className="relative rounded-2xl overflow-hidden border border-[#3E281B] bg-[#1A100A] text-[#FBF8F3] group cartify-card-shadow">
        <div key={currentBanner.id} className="relative h-64 sm:h-72 w-full animate-hero-slide">
          <img
            src={currentBanner.image}
            alt={currentBanner.alt}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMG;
            }}
            className="w-full h-full object-cover opacity-50 cartify-img-effect"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#140B06]/95 via-[#140B06]/75 to-transparent flex items-center px-6 sm:px-10">
            <div className="max-w-xl space-y-2">
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#D4A359] font-semibold">
                {currentBanner.tag}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                {currentBanner.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#E6D7C3]/85">
                {currentBanner.subtitle}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handlePrevBanner}
          aria-label="Previous contact banner"
          className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#1F130C]/85 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] items-center justify-center transition-all cursor-pointer shadow-md"
        >
          <ChevronLeft size={17} />
        </button>
        <button
          onClick={handleNextBanner}
          aria-label="Next contact banner"
          className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-[#1F130C]/85 hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] border border-[#4A3020] items-center justify-center transition-all cursor-pointer shadow-md"
        >
          <ChevronRight size={17} />
        </button>

        <div className="absolute bottom-4 right-6 flex items-center gap-2 z-10">
          {CONTACT_BANNERS.map((b, idx) => (
            <button
              key={b.id}
              onClick={() => setBannerIdx(idx)}
              aria-label={`Select contact banner ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                bannerIdx === idx
                  ? "w-7 bg-[#D4A359]"
                  : "w-2 bg-[#E6D7C3]/45 hover:bg-[#E6D7C3]/80"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Info Cards + Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Info Cards */}
        <div className="space-y-4">
          <div className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-5 flex items-start gap-3.5 cartify-card-shadow">
            <MapPin className="text-[#D4A359] shrink-0 mt-0.5" size={18} />
            <div>
              <h3 className="font-semibold text-sm text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
                Visit us
              </h3>
              <p className="text-xs text-[#E6D7C3]/80 mt-1">
                Zindabazar, Sylhet 3100, Bangladesh
              </p>
            </div>
          </div>

          <div className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-5 flex items-start gap-3.5 cartify-card-shadow">
            <Phone className="text-[#D4A359] shrink-0 mt-0.5" size={18} />
            <div>
              <h3 className="font-semibold text-sm text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
                Call us
              </h3>
              <p className="text-xs text-[#E6D7C3]/80 mt-1">
                +880 1759-945057
              </p>
            </div>
          </div>

          <div className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-5 flex items-start gap-3.5 cartify-card-shadow">
            <Mail className="text-[#D4A359] shrink-0 mt-0.5" size={18} />
            <div>
              <h3 className="font-semibold text-sm text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
                Email
              </h3>
              <p className="text-xs text-[#E6D7C3]/80 mt-1">
                support@cartifystore.com
              </p>
            </div>
          </div>

          <div className="group rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-5 flex items-start gap-3.5 cartify-card-shadow">
            <Clock className="text-[#D4A359] shrink-0 mt-0.5" size={18} />
            <div>
              <h3 className="font-semibold text-sm text-[#FBF8F3] group-hover:text-[#F3D299] transition-colors">
                Opening hours
              </h3>
              <p className="text-xs text-[#E6D7C3]/80 mt-1">
                Daily: 10:00 AM – 10:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-2 rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] p-6 sm:p-8 cartify-card-shadow">
          <h2 className="font-serif text-2xl font-bold">
            Send us a <span className="italic text-[#D4A359]">message</span>
          </h2>

          {sent && (
            <div className="mt-4 p-3.5 rounded-xl bg-[#192A1E] border border-emerald-700/50 text-emerald-200 text-xs flex items-center gap-2">
              <CheckCircle2 size={16} />
              <span>Message recorded! Thanks for reaching out to Cartify.</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#E6D7C3] mb-1.5">
                  Your name
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Full name"
                  className="w-full rounded-xl bg-[#1A0F09] border border-[#3E281B] px-4 py-3 text-[#FBF8F3] placeholder-[#A89074] focus:outline-none focus:border-[#D4A359] transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#E6D7C3] mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl bg-[#1A0F09] border border-[#3E281B] px-4 py-3 text-[#FBF8F3] placeholder-[#A89074] focus:outline-none focus:border-[#D4A359] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#E6D7C3] mb-1.5">
                What can we help with?
              </label>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full rounded-xl bg-[#1A0F09] border border-[#3E281B] px-4 py-3 text-[#FBF8F3] focus:outline-none focus:border-[#D4A359] transition-colors"
              >
                <option>General enquiry</option>
                <option>Product availability</option>
                <option>Order & delivery</option>
                <option>Partnership & bulk</option>
              </select>
            </div>

            <div>
              <label className="block text-[#E6D7C3] mb-1.5">Message</label>
              <textarea
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell us a little more..."
                className="w-full rounded-xl bg-[#1A0F09] border border-[#3E281B] px-4 py-3 text-[#FBF8F3] placeholder-[#A89074] focus:outline-none focus:border-[#D4A359] transition-colors"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl cartify-btn-gold text-xs font-semibold cursor-pointer"
            >
              Send message
            </button>
          </form>
        </div>
      </div>

      {/* Map Section */}
      <section className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#382317] overflow-hidden cartify-card-shadow">
        <div className="p-6 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#332015]">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
              FIND US ON THE MAP
            </p>
            <h2 className="font-serif text-2xl font-bold mt-0.5">
              Zindabazar, <span className="italic text-[#D4A359]">Sylhet</span>
            </h2>
          </div>
          <a
            href="https://maps.google.com/?q=Zindabazar,Sylhet,Bangladesh"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2.5 rounded-xl cartify-btn-outline text-xs font-semibold inline-flex items-center gap-2 self-start sm:self-auto"
          >
            <span>Open in Google Maps</span>
            <ExternalLink size={14} />
          </a>
        </div>

        <div className="w-full h-80 sm:h-96 bg-[#1A0F09]">
          <iframe
            title="Cartify Location Map - Zindabazar Sylhet"
            src="https://www.openstreetmap.org/export/embed.html?bbox=91.8620%2C24.8900%2C91.8780%2C24.9020&layer=mapnik&marker=24.8960%2C91.8700"
            className="w-full h-full border-0"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
