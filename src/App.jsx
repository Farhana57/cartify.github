import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import StoreStatusTicker from "./components/StoreStatusTicker";
import ToastBanner from "./components/ToastBanner";

import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import WishlistDrawer from "./components/WishlistDrawer";
import FeedbackModal from "./components/FeedbackModal";
import FloatingActions from "./components/FloatingActions";
import {
  PRODUCTS as INITIAL_PRODUCTS,
  REVIEWS as INITIAL_REVIEWS,
} from "./data/storeData";

import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import GalleryPage from "./pages/GalleryPage";
import OffersPage from "./pages/OffersPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import LocationPage from "./pages/LocationPage";
import FaqPage from "./pages/FaqPage";
import AdminDashboard from "./pages/AdminDashboard";
import OrderTrackingPage from "./pages/OrderTrackingPage";

const STORAGE_KEYS = {
  PRODUCTS: "cartify_admin_products_v1",
  ORDERS: "cartify_admin_orders_v1",
  COUPONS: "cartify_admin_coupons_v1",
  ADMIN_AUTH: "cartify_admin_auth_v1",
  WISHLIST: "cartify_admin_wishlist_v1",
};

const DEFAULT_COUPONS = [
  {
    id: "cpn-10",
    code: "CARTIFY10",
    discountPercent: 10,
    minOrder: 2000,
    active: true,
  },
  {
    id: "cpn-15",
    code: "CARTIFY15",
    discountPercent: 15,
    minOrder: 0,
    active: true,
  },
];

const INITIAL_ORDERS = [
  {
    id: "ORD-1041",
    customerName: "Nusrat Jahan",
    customerEmail: "nusrat@example.com",
    items: [
      {
        id: INITIAL_PRODUCTS[0]?.id || "p1",
        name: INITIAL_PRODUCTS[0]?.name || "Smart Desk Lamp",
        category: INITIAL_PRODUCTS[0]?.category || "home",
        price: INITIAL_PRODUCTS[0]?.price || 1850,
        qty: 1,
      },
    ],
    total: INITIAL_PRODUCTS[0]?.price || 1850,
    couponCode: "",
    status: "Pending",
    createdAt: "Today, 10:30 AM",
  },
  {
    id: "ORD-1040",
    customerName: "Tariq Mahmud",
    customerEmail: "tariq@example.com",
    items: [
      {
        id: INITIAL_PRODUCTS[1]?.id || "p2",
        name: INITIAL_PRODUCTS[1]?.name || "Minimalist Watch",
        category: INITIAL_PRODUCTS[1]?.category || "accessories",
        price: INITIAL_PRODUCTS[1]?.price || 2650,
        qty: 1,
      },
    ],
    total: INITIAL_PRODUCTS[1]?.price || 2650,
    couponCode: "CARTIFY10",
    status: "Delivered",
    createdAt: "Yesterday",
  },
];

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(fallback) && !Array.isArray(parsed) ? fallback : parsed;
  } catch {
    return fallback;
  }
}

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
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const [toastMessage, setToastMessage] = useState("");
  const toastTimerRef = useRef(null);

  const [wishlistItems, setWishlistItems] = useState(() =>
    loadFromStorage(STORAGE_KEYS.WISHLIST, [])
  );
  const [products, setProducts] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [orders, setOrders] = useState(() =>
    loadFromStorage(STORAGE_KEYS.ORDERS, INITIAL_ORDERS)
  );
  const [coupons, setCoupons] = useState(() =>
    loadFromStorage(STORAGE_KEYS.COUPONS, DEFAULT_COUPONS)
  );
  const [isAdminAuth, setIsAdminAuth] = useState(() =>
    Boolean(loadFromStorage(STORAGE_KEYS.ADMIN_AUTH, false))
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlistItems));
    } catch {
      // ignore storage quota errors
    }
  }, [wishlistItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // ignore storage quota errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COUPONS, JSON.stringify(coupons));
    } catch {
      // ignore storage quota errors
    }
  }, [coupons]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, JSON.stringify(isAdminAuth));
    } catch {
      // ignore storage quota errors
    }
  }, [isAdminAuth]);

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

  const handleToggleWishlist = (product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showToast(`${product.name} removed from wishlist.`);
        return prev.filter((item) => item.id !== product.id);
      }
      showToast(`${product.name} saved to wishlist.`);
      return [product, ...prev];
    });
  };

  const handleRemoveWishlist = (id) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
    showToast("Removed from wishlist.");
  };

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

  const handleMoveWishlistToCart = (product) => {
    handleAddToCart(product);
    setWishlistItems((prev) => prev.filter((item) => item.id !== product.id));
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
  };

  const handleCreateOrder = (orderData) => {
    const newOrder = {
      id: `ORD-${Math.floor(1050 + Math.random() * 8900)}`,
      customerName: orderData.customerName || "Store Customer",
      customerEmail: orderData.customerEmail || "",
      items: orderData.items || [],
      total: orderData.total || 0,
      couponCode: orderData.couponCode || "",
      status: "Pending",
      createdAt: "Just now",
    };
    setOrders((prev) => [newOrder, ...prev]);
    showToast(`Order #${newOrder.id} placed!`);
  };

  const handleAddProduct = (newProd) => {
    const created = {
      ...newProd,
      id: `prod-${Date.now()}`,
    };
    setProducts((prev) => [created, ...prev]);
    showToast(`${created.name} added to store.`);
  };

  const handleUpdateProduct = (id, updatedFields) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updatedFields } : p))
    );
    showToast("Product updated.");
  };

  const handleDeleteProduct = (id) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    showToast("Product deleted.");
  };

  const handleUpdateOrderStatus = (orderId, nextStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: nextStatus } : o))
    );
    showToast(`Order #${orderId} marked as ${nextStatus}.`);
  };

  const handleDeleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
    showToast(`Order #${orderId} deleted.`);
  };

  const handleBulkDeleteOrders = (ids) => {
    const idSet = new Set(ids);
    setOrders((prev) => prev.filter((o) => !idSet.has(o.id)));
    showToast(`${ids.length} selected orders deleted.`);
  };

  const handleClearCompletedOrders = () => {
    setOrders((prev) =>
      prev.filter((o) => o.status !== "Delivered" && o.status !== "Cancelled")
    );
    showToast("Cleared completed & cancelled orders.");
  };

  const handleAddCoupon = (newCoupon) => {
    setCoupons((prev) => [newCoupon, ...prev]);
    showToast(`Coupon ${newCoupon.code} added.`);
  };

  const handleToggleCoupon = (couponId) => {
    setCoupons((prev) =>
      prev.map((c) => (c.id === couponId ? { ...c, active: !c.active } : c))
    );
    showToast("Coupon status updated.");
  };

  const handleDeleteCoupon = (couponId) => {
    setCoupons((prev) => prev.filter((c) => c.id !== couponId));
    showToast("Coupon deleted.");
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
          wishlistCount={wishlistItems.length}
          onOpenCart={() => setCartOpen(true)}
          onOpenWishlist={() => setWishlistOpen(true)}
          onOpenFeedback={() => setFeedbackOpen(true)}
        />

        <main className="flex-1">
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  darkMode={darkMode}
                  products={products}
                  wishlistItems={wishlistItems}
                  onToggleWishlist={handleToggleWishlist}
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
                  products={products}
                  wishlistItems={wishlistItems}
                  onToggleWishlist={handleToggleWishlist}
                  onAddToCart={handleAddToCart}
                />
              }
            />
            <Route
              path="/track-order"
              element={
                <OrderTrackingPage darkMode={darkMode} orders={orders} />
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
            <Route
              path="/admin"
              element={
                <AdminDashboard
                  darkMode={darkMode}
                  isAdminAuth={isAdminAuth}
                  onAdminLogin={() => setIsAdminAuth(true)}
                  onAdminLogout={() => setIsAdminAuth(false)}
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  orders={orders}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onDeleteOrder={handleDeleteOrder}
                  onBulkDeleteOrders={handleBulkDeleteOrders}
                  onClearCompletedOrders={handleClearCompletedOrders}
                  coupons={coupons}
                  onAddCoupon={handleAddCoupon}
                  onToggleCoupon={handleToggleCoupon}
                  onDeleteCoupon={handleDeleteCoupon}
                />
              }
            />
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
          coupons={coupons}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onCreateOrder={handleCreateOrder}
        />

        <WishlistDrawer
          isOpen={wishlistOpen}
          onClose={() => setWishlistOpen(false)}
          wishlistItems={wishlistItems}
          onRemoveWishlist={handleRemoveWishlist}
          onMoveToCart={handleMoveWishlistToCart}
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
