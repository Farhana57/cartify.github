import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import StoreStatusTicker from "./components/StoreStatusTicker";
import ToastBanner from "./components/ToastBanner";

import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import FeedbackModal from "./components/FeedbackModal";
import FloatingActions from "./components/FloatingActions";
import { REVIEWS as INITIAL_REVIEWS } from "./data/storeData";

import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import GalleryPage from "./pages/GalleryPage";
import OffersPage from "./pages/OffersPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LocationPage from "./pages/LocationPage";
import FaqPage from "./pages/FaqPage";

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return null;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage("");
    }, 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to cart.`);
  };

  const handleUpdateQty = (id, nextQty) => {
    if (nextQty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      showToast("Item removed from cart.");
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty: nextQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    showToast("Item removed from cart.");
  };

  const handleClearCart = () => {
    setCartItems([]);
    showToast("Cart cleared.");
  };

  const handleAddReview = (newReview) => {
    setReviews((prev) => [newReview, ...prev]);
    showToast("Thanks for your feedback!");
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <BrowserRouter>
      <ScrollToTopOnRoute />
      <div
        className={`min-h-screen flex flex-col transition-colors ${
          darkMode
            ? "bg-[#1A100A] text-[#FBF8F3]"
            : "bg-[#FBF8F3] text-[#24150D]"
        }`}
      >
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          cartCount={cartCount}
          onOpenCart={() => setCartOpen(true)}
          onOpenFeedback={() => setFeedbackOpen(true)}
        />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  darkMode={darkMode}
                  onAddToCart={handleAddToCart}
                  onOpenFeedback={() => setFeedbackOpen(true)}
                  reviews={reviews}
                />
              }
            />
            <Route
              path="/shop"
              element={
                <ShopPage
                  darkMode={darkMode}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/gallery"
              element={<GalleryPage darkMode={darkMode} />}
            />
            <Route
              path="/offers"
              element={<OffersPage darkMode={darkMode} />}
            />
            <Route
              path="/about"
              element={<AboutPage darkMode={darkMode} />}
            />
            <Route
              path="/contact"
              element={<ContactPage darkMode={darkMode} />}
            />
            <Route
              path="/location"
              element={<LocationPage darkMode={darkMode} />}
            />
            <Route path="/faq" element={<FaqPage darkMode={darkMode} />} />
          </Routes>
        </main>

        <StoreStatusTicker darkMode={darkMode} />

        <Footer />

        <FloatingActions />

        <ToastBanner
          message={toastMessage}
          onClose={() => setToastMessage("")}
        />

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cartItems={cartItems}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />

        <FeedbackModal
          isOpen={feedbackOpen}
          onClose={() => setFeedbackOpen(false)}
          onAddReview={handleAddReview}
        />
      </div>
    </BrowserRouter>
  );
}
