import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import cartifyLogo from "../assets/cartify-logo.png";

export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-[#160D08] text-[#E6D7C3] border-t border-[#332015] pt-14 pb-8 px-4 sm:px-6 lg:px-8 relative"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-[#2E1C12]">
        {/* Column 1: Brand + Logo */}
        <div>
          <Link to="/" className="inline-flex items-center gap-2.5">
            <img
              src={cartifyLogo}
              alt="Cartify logo"
              className="h-10 w-auto object-contain rounded-md"
            />
          </Link>
          <p className="text-xs text-[#D6C4B0]/75 mt-4 leading-relaxed max-w-xs">
            Your one-stop destination for curated electronics, fashion,
            skincare, home living essentials, and everyday accessories.
          </p>
          <p className="text-xs text-[#D4A359] mt-3 font-medium">
            Curated picks. Quality you can count on.
          </p>
        </div>

        {/* Column 2: Explore */}
        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4A359] mb-4">
            Explore
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6C4B0]/80">
            <li>
              <Link to="/" className="hover:text-[#D4A359]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-[#D4A359]">
                All Products
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-[#D4A359]">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/offers" className="hover:text-[#D4A359]">
                Offers
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-[#D4A359]">
                Our Story
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Care */}
        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4A359] mb-4">
            Customer Care
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6C4B0]/80">
            <li>
              <Link to="/contact" className="hover:text-[#D4A359]">
                Contact us
              </Link>
            </li>
            <li>
              <Link to="/location" className="hover:text-[#D4A359]">
                Find our hub
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-[#D4A359]">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/offers" className="hover:text-[#D4A359]">
                Deals & Bundles
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Visit & Contact */}
        <div>
          <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#D4A359] mb-4">
            Visit & Contact
          </h4>
          <ul className="space-y-2.5 text-xs text-[#D6C4B0]/80">
            <li className="flex items-start gap-2">
              <MapPin size={14} className="text-[#D4A359] shrink-0 mt-0.5" />
              <span>Zindabazar, Sylhet 3100, Bangladesh</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-[#D4A359] shrink-0" />
              <span>+880 1759-945057</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={14} className="text-[#D4A359] shrink-0" />
              <span>support@cartifystore.com</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={14} className="text-[#D4A359] shrink-0" />
              <span>Daily: 10:00 AM – 10:00 PM</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#D6C4B0]/60">
        <p>© {new Date().getFullYear()} Cartify. All rights reserved.</p>
        <p>Built with React, Vite & Tailwind CSS</p>
      </div>
    </footer>
  );
}
