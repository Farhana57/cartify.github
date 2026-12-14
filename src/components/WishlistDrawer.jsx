import React from "react";
import { X, Heart, ShoppingBag, Trash2 } from "lucide-react";
import { FALLBACK_IMG } from "../data/storeData";

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlistItems = [],
  onRemoveWishlist,
  onMoveToCart,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-md bg-[#1F130C] text-[#FBF8F3] h-full shadow-2xl border-l border-[#3D271B] flex flex-col">
        <div className="px-6 py-5 border-b border-[#3D271B] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Heart size={20} className="text-[#D4A359] fill-[#D4A359]" />
            <h3 className="font-serif text-xl font-bold">
              Wishlist ({wishlistItems.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close wishlist drawer"
            className="p-1.5 rounded-lg hover:bg-[#362216] text-[#D6C4B0] cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {wishlistItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-[#D6C4B0]/65">
              <Heart size={42} className="mb-3 opacity-40" />
              <p className="font-serif text-lg">Your wishlist is empty</p>
              <p className="text-xs mt-1">
                Tap the heart icon on any product to save it here.
              </p>
            </div>
          ) : (
            wishlistItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-3.5 p-3 rounded-2xl bg-[#2A1910] border border-[#3E271A]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-16 h-16 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-sm font-bold truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#D4A359] font-semibold mt-0.5">
                    ৳{Number(item.price).toLocaleString()}
                  </p>

                  <div className="flex items-center justify-between gap-2 mt-2.5">
                    <button
                      onClick={() => onMoveToCart?.(item)}
                      className="px-3 py-1.5 rounded-lg cartify-btn-gold text-[11px] font-bold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <ShoppingBag size={12} />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      onClick={() => onRemoveWishlist?.(item.id)}
                      aria-label={`Remove ${item.name} from wishlist`}
                      className="p-1.5 rounded-lg text-red-400/80 hover:text-red-400 hover:bg-[#1A0F09] cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
