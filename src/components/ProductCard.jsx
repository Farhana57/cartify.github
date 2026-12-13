import React from "react";
import { Plus, Check } from "lucide-react";

export default function ProductCard({ product, onAddToCart, addedId }) {
  const isAdded = addedId === product.id;

  return (
    <div className="group rounded-2xl overflow-hidden bg-[#2B1A11] border border-[#3E271A] shadow-md hover:shadow-xl hover:border-[#D4A359]/60 transition-all duration-300 flex flex-col">
      {/* Product Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-[#1D110B]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#1D110B]/80 text-[#D4A359] backdrop-blur-sm">
          {product.categoryLabel}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between text-[#FBF8F3]">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#D4A359]/80 font-medium">
            {product.categoryLabel}
          </p>
          <h3 className="font-serif text-base sm:text-lg font-bold mt-1 text-[#FBF8F3] group-hover:text-[#D4A359] transition-colors">
            {product.name}
          </h3>
          <p className="text-xs text-[#D6C4B0]/75 mt-1.5 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Add Button */}
        <div className="mt-5 pt-3 border-t border-[#3E271A] flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase text-[#D6C4B0]/60 block">
              Price
            </span>
            <span className="text-base font-bold text-[#D4A359]">
              ${product.price.toFixed(2)}
            </span>
          </div>

          <button
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className={`h-9 w-9 rounded-lg flex items-center justify-center font-bold transition-all cursor-pointer ${
              isAdded
                ? "bg-emerald-500 text-white scale-105"
                : "bg-[#FBF8F3] hover:bg-[#D4A359] text-[#1F130C]"
            }`}
          >
            {isAdded ? <Check size={17} /> : <Plus size={17} />}
          </button>
        </div>
      </div>
    </div>
  );
}
