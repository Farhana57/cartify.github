import React, { useState } from "react";
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2 } from "lucide-react";
import { FALLBACK_IMG } from "../data/storeData";

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [couponInput, setCouponInput] = useState("");
  const [discountRate, setDiscountRate] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );
  const discount = Math.round(subtotal * discountRate);
  const discountedSubtotal = Math.max(0, subtotal - discount);
  const deliveryFee =
    cartItems.length === 0 ? 0 : discountedSubtotal >= 3000 ? 0 : 80;
  const total = discountedSubtotal + deliveryFee;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();

    if (code === "CARTIFY10") {
      if (subtotal < 2000) {
        setDiscountRate(0);
        setCouponMessage("CARTIFY10 applies on orders of ৳2,000 or above.");
        return;
      }
      setDiscountRate(0.1);
      setCouponMessage("10% discount applied with CARTIFY10.");
      return;
    }

    if (code === "CARTIFY15") {
      setDiscountRate(0.15);
      setCouponMessage("15% promo discount applied with CARTIFY15.");
      return;
    }

    setDiscountRate(0);
    setCouponMessage("Invalid code. Try CARTIFY10.");
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart?.();
      setOrderPlaced(false);
      setDiscountRate(0);
      setCouponMessage("");
      setCouponInput("");
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-xs"
      />

      {/* Drawer */}
      <div className="relative z-10 w-full max-w-md bg-[#1F130C] text-[#FBF8F3] h-full shadow-2xl border-l border-[#3D271B] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#3D271B] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} className="text-[#D4A359]" />
            <h3 className="font-serif text-xl font-bold">Your Cart</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close cart drawer"
            className="p-1.5 rounded-lg hover:bg-[#362216] text-[#D6C4B0] cursor-pointer"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orderPlaced ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <CheckCircle2 size={54} className="text-emerald-400 mb-4" />
              <h4 className="font-serif text-2xl font-bold text-[#D4A359]">
                Order Confirmed!
              </h4>
              <p className="text-sm text-[#D6C4B0]/80 mt-2 max-w-xs">
                Thank you for shopping with Cartify. Your items are being
                prepared for dispatch.
              </p>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 text-[#D6C4B0]/65">
              <ShoppingBag size={44} className="mb-3 opacity-40" />
              <p className="font-serif text-lg">Your cart is empty</p>
              <p className="text-xs mt-1">
                Explore our collections and add your favorite products.
              </p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-3 rounded-2xl bg-[#2A1910] border border-[#3E271A]"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  className="w-18 h-18 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif text-sm font-bold truncate">
                    {item.name}
                  </h4>
                  <p className="text-xs text-[#D4A359] font-semibold mt-0.5">
                    ৳{item.price.toLocaleString()}
                  </p>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2 bg-[#1A0F09] rounded-lg px-2 py-1 border border-[#3E271A]">
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="text-[#D6C4B0] hover:text-[#D4A359] cursor-pointer"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="text-xs font-bold w-5 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                        className="text-[#D6C4B0] hover:text-[#D4A359] cursor-pointer"
                      >
                        <Plus size={13} />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="text-red-400/80 hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout */}
        {cartItems.length > 0 && !orderPlaced && (
          <div className="p-6 border-t border-[#3D271B] bg-[#180E08] space-y-4">
            {/* Promo Input */}
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                placeholder="Promo code (CARTIFY10)"
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#26160D] border border-[#3E271A] text-xs text-[#FBF8F3] placeholder-[#8A705A] outline-none focus:border-[#D4A359]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#362216] hover:bg-[#D4A359] text-[#FBF8F3] hover:text-[#1F130C] text-xs font-bold transition-colors cursor-pointer"
              >
                Apply
              </button>
            </form>

            {couponMessage && (
              <p
                className={`text-xs ${
                  discountRate > 0 ? "text-emerald-400" : "text-[#E5B66C]"
                }`}
              >
                {discountRate > 0 ? `✓ ${couponMessage}` : couponMessage}
              </p>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-[#D6C4B0]/75">
                <span>Subtotal</span>
                <span>৳{subtotal.toLocaleString()}</span>
              </div>
              {discountRate > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount ({Math.round(discountRate * 100)}%)</span>
                  <span>-৳{discount.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between text-[#D6C4B0]/75">
                <span>Delivery</span>
                <span>
                  {deliveryFee === 0 ? "Free" : `৳${deliveryFee.toLocaleString()}`}
                </span>
              </div>
              <div className="flex justify-between text-base font-bold text-[#FBF8F3] pt-2 border-t border-[#3D271B]">
                <span>Total</span>
                <span className="text-[#D4A359]">৳{total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-3 rounded-xl bg-[#D4A359] hover:bg-[#c29147] text-[#1F130C] font-bold text-sm transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
