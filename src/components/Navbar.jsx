import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { ShoppingBag, Heart, User, Sun, Moon, Menu, X } from "lucide-react";
import cartifyLogo from "../assets/cartify-logo.png";

export default function Navbar({
  darkMode,
  setDarkMode,
  cartCount,
  wishlistCount = 0,
  onOpenCart,
  onOpenWishlist,
  onOpenFeedback,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/shop" },
    { label: "Gallery", to: "/gallery" },
    { label: "Offers", to: "/offers" },
    { label: "Track Order", to: "/track-order" },
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
    { label: "Location", to: "/location" },
    { label: "FAQ", to: "/faq" },
    { label: "Admin", to: "/admin" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#1F130C]/95 backdrop-blur-md border-b border-[#3D271B] text-[#FBF8F3] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3.5">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src={cartifyLogo}
              alt="Cartify logo"
              className="h-9 sm:h-10 w-auto object-contain rounded-md"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-5 text-sm font-medium">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#D4A359] font-semibold"
                      : "text-[#E6D7C3]/85 hover:text-[#D4A359]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Light / Dark Mode Switch */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle theme"
              className="relative inline-flex h-7 w-13 items-center rounded-full bg-[#362216] border border-[#523524] p-1 transition-colors cursor-pointer"
            >
              <span
                className={`flex h-5 w-5 items-center justify-center rounded-full bg-[#D4A359] text-[#1F130C] shadow-md transform transition-transform duration-300 ${
                  darkMode ? "translate-x-6" : "translate-x-0"
                }`}
              >
                {darkMode ? <Moon size={12} /> : <Sun size={12} />}
              </span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              aria-label="Open Wishlist"
              className="relative p-2 rounded-full hover:bg-[#362216] text-[#FBF8F3] hover:text-[#D4A359] transition-colors cursor-pointer"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4.5 min-w-[18px] px-1 rounded-full bg-[#D4A359] text-[#1F130C] text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              aria-label="Open Cart"
              className="relative p-2 rounded-full hover:bg-[#362216] text-[#FBF8F3] hover:text-[#D4A359] transition-colors cursor-pointer"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4.5 min-w-[18px] px-1 rounded-full bg-[#D4A359] text-[#1F130C] text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Account / Review Modal Shortcut */}
            <button
              onClick={onOpenFeedback}
              title="Account & Reviews"
              className="hidden sm:flex p-2 rounded-full hover:bg-[#362216] text-[#FBF8F3] hover:text-[#D4A359] transition-colors cursor-pointer"
            >
              <User size={20} />
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-[#362216] text-[#FBF8F3]"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#26170F] border-t border-[#3D271B] px-6 py-4 space-y-2.5">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block py-1.5 text-sm ${
                  isActive
                    ? "text-[#D4A359] font-semibold"
                    : "text-[#E6D7C3] hover:text-[#D4A359]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  );
}
