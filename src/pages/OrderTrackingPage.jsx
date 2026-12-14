import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, PackageCheck, Clock, Truck, XCircle } from "lucide-react";

const STATUS_STEPS = ["Pending", "Processing", "Delivered"];

export default function OrderTrackingPage({ darkMode = true, orders = [] }) {
  const [searchId, setSearchId] = useState(orders[0]?.id || "");
  const [submittedQuery, setSubmittedQuery] = useState(orders[0]?.id || "");

  const matchedOrder = useMemo(() => {
    const clean = submittedQuery.trim().toLowerCase();
    if (!clean) return orders[0] || null;
    return (
      orders.find(
        (o) =>
          String(o.id).toLowerCase() === clean ||
          String(o.id).toLowerCase().includes(clean)
      ) || null
    );
  }, [orders, submittedQuery]);

  const handleTrackSubmit = (e) => {
    e.preventDefault();
    setSubmittedQuery(searchId);
  };

  const currentStepIndex = matchedOrder
    ? STATUS_STEPS.indexOf(matchedOrder.status)
    : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="space-y-2">
        <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
          LIVE ORDER STATUS
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-bold">
          Track Your <span className="italic text-[#D4A359]">Order</span>
        </h1>
        <p
          className={`text-xs sm:text-sm ${
            darkMode ? "text-[#D6C4B0]/80" : "text-[#4A3224]"
          }`}
        >
          Enter your Order ID (for example,{" "}
          <span className="font-semibold text-[#D4A359]">
            {orders[0]?.id || "ORD-1041"}
          </span>
          ) to check real-time fulfillment status.
        </p>
      </div>

      {/* Search Form */}
      <form
        onSubmit={handleTrackSubmit}
        className="flex flex-col sm:flex-row gap-3 rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-4 cartify-card-shadow"
      >
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B89F82]"
          />
          <input
            type="text"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            placeholder="Enter Order ID (e.g. ORD-1041)"
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] placeholder-[#8A705A] focus:outline-none focus:border-[#D4A359]"
          />
        </div>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-xl cartify-btn-gold text-xs font-bold cursor-pointer"
        >
          Track Order
        </button>
      </form>

      {/* Recent Order Quick Chips */}
      {orders.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={darkMode ? "text-[#D6C4B0]/70" : "text-[#5C4131]"}>
            Recent orders:
          </span>
          {orders.slice(0, 4).map((ord) => (
            <button
              key={ord.id}
              type="button"
              onClick={() => {
                setSearchId(ord.id);
                setSubmittedQuery(ord.id);
              }}
              className="px-3 py-1 rounded-full bg-[#24150D] hover:bg-[#331E13] text-[#F3D299] border border-[#452C1D] text-[11px] font-semibold cursor-pointer"
            >
              {ord.id}
            </button>
          ))}
        </div>
      )}

      {/* Order Result Card */}
      {!matchedOrder ? (
        <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-8 text-center space-y-2 cartify-card-shadow">
          <p className="font-serif text-xl font-bold text-[#D4A359]">
            No order found
          </p>
          <p className="text-xs text-[#D6C4B0]/75">
            Check the Order ID or place a new order from the{" "}
            <Link to="/shop" className="underline text-[#D4A359]">
              Shop page
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-6 space-y-6 cartify-card-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#362216]">
            <div>
              <p className="text-xs text-[#D6C4B0]/70">
                Placed on {matchedOrder.createdAt || "Recently"}
              </p>
              <h2 className="font-serif text-2xl font-bold text-[#D4A359]">
                Order #{matchedOrder.id}
              </h2>
              <p className="text-xs text-[#E6D7C3]/85 mt-0.5">
                Customer: {matchedOrder.customerName || "Store Customer"}
              </p>
            </div>

            <div className="self-start sm:self-center px-3.5 py-1.5 rounded-full bg-[#1A0F09] border border-[#4A3020] text-xs font-bold text-[#F3D299]">
              Status: {matchedOrder.status}
            </div>
          </div>

          {/* Progress Steps */}
          {matchedOrder.status === "Cancelled" ? (
            <div className="flex items-center gap-2.5 p-3.5 rounded-xl bg-red-950/50 border border-red-800/50 text-red-200 text-xs">
              <XCircle size={18} className="shrink-0 text-red-400" />
              <span>This order has been cancelled.</span>
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-3">
              {STATUS_STEPS.map((step, idx) => {
                const completed = currentStepIndex >= idx;
                const Icon =
                  idx === 0 ? Clock : idx === 1 ? Truck : PackageCheck;
                return (
                  <div
                    key={step}
                    className={`p-3.5 rounded-xl border text-center space-y-1.5 ${
                      completed
                        ? "bg-[#2E1B11] border-[#D4A359] text-[#FBF8F3]"
                        : "bg-[#1A0F09] border-[#332015] text-[#D6C4B0]/50"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={`mx-auto ${
                        completed ? "text-[#D4A359]" : "text-[#8A705A]"
                      }`}
                    />
                    <p className="text-xs font-bold">{step}</p>
                  </div>
                );
              })}
            </div>
          )}

          {/* Ordered Items */}
          <div className="space-y-2.5">
            <h3 className="text-xs uppercase tracking-wider text-[#D4A359] font-semibold">
              Items in Order
            </h3>
            <div className="space-y-2">
              {(matchedOrder.items || []).map((item, i) => (
                <div
                  key={`${item.id}-${i}`}
                  className="flex items-center justify-between text-xs p-3 rounded-xl bg-[#1A0F09] border border-[#332015]"
                >
                  <span>
                    {item.name} × {item.qty}
                  </span>
                  <span className="font-semibold text-[#F3D299]">
                    ৳{Number(item.price * item.qty).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Total Summary */}
          <div className="pt-4 border-t border-[#362216] flex items-center justify-between text-sm font-bold">
            <span>
              Total Paid
              {matchedOrder.couponCode ? ` (${matchedOrder.couponCode})` : ""}
            </span>
            <span className="text-lg text-[#D4A359]">
              ৳{Number(matchedOrder.total || 0).toLocaleString()}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
