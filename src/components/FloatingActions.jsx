import React, { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 250);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const whatsappUrl =
    "https://wa.me/8801759945057?text=Hello%20Cartify%2C%20I%20need%20help%20with%20an%20order.";

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-center gap-3">
      {/* WhatsApp Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="h-12 w-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white flex items-center justify-center shadow-[0_10px_25px_rgba(37,211,102,0.45)] hover:-translate-y-1 transition-all duration-300"
      >
        <MessageCircle size={22} />
      </a>

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={handleScrollTop}
          aria-label="Scroll to top"
          title="Scroll to top"
          className="h-11 w-11 rounded-full cartify-btn-gold flex items-center justify-center cursor-pointer animate-gallery-slide"
        >
          <ArrowUp size={19} />
        </button>
      )}
    </div>
  );
}
