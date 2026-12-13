import React from "react";
import { CheckCircle2, X } from "lucide-react";

export default function ToastBanner({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="fixed bottom-5 left-5 z-50 max-w-sm animate-gallery-slide">
      <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#D4A359]/70 shadow-[0_14px_32px_rgba(0,0,0,0.5)]">
        <CheckCircle2 size={18} className="text-[#D4A359] shrink-0" />
        <p className="text-xs sm:text-sm font-medium text-[#FBF8F3] flex-1">
          {message}
        </p>
        <button
          onClick={onClose}
          aria-label="Close toast notification"
          className="p-1 rounded-lg hover:bg-[#362216] text-[#D6C4B0] hover:text-[#F3D299] transition-colors cursor-pointer"
        >
          <X size={15} />
        </button>
      </div>
    </div>
  );
}
