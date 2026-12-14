import React, { useMemo, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tag,
  Trash2,
  Plus,
  Edit3,
  CheckCircle2,
  LogOut,
  Lock,
  Search,
  Sparkles,
} from "lucide-react";
import { CATEGORIES, FALLBACK_IMG } from "../data/storeData";

const DEMO_ADMIN_EMAIL = "admin@cartify.store";
const DEMO_ADMIN_PASS = "cartify123";

const emptyProductForm = {
  name: "",
  category: "electronics",
  price: "",
  description: "",
  image: "",
};

const emptyCouponForm = {
  code: "",
  discountPercent: "10",
  minOrder: "0",
};

export default function AdminDashboard({
  darkMode = true,
  isAdminAuth = false,
  onAdminLogin,
  onAdminLogout,
  products = [],
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  orders = [],
  onUpdateOrderStatus,
  onDeleteOrder,
  onBulkDeleteOrders,
  onClearCompletedOrders,
  coupons = [],
  onAddCoupon,
  onToggleCoupon,
  onDeleteCoupon,
}) {
  const [emailInput, setEmailInput] = useState(DEMO_ADMIN_EMAIL);
  const [passInput, setPassInput] = useState(DEMO_ADMIN_PASS);
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState("overview");
  const [productSearch, setProductSearch] = useState("");
  const [productForm, setProductForm] = useState(emptyProductForm);
  const [editingProductId, setEditingProductId] = useState(null);

  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [selectedOrderIds, setSelectedOrderIds] = useState([]);

  const [couponForm, setCouponForm] = useState(emptyCouponForm);

  const categoryOptions = useMemo(
    () => CATEGORIES.filter((c) => c.id !== "all"),
    []
  );

  const stats = useMemo(() => {
    const validOrders = orders.filter((o) => o.status !== "Cancelled");
    const totalRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0);
    const uniqueCustomers = new Set(
      orders.map((o) => (o.customerEmail || o.customerName || "").toLowerCase())
    ).size;

    const categorySales = categoryOptions.map((cat) => {
      const catTotal = validOrders.reduce((sum, order) => {
        const itemsSum = (order.items || [])
          .filter((item) => item.category === cat.id)
          .reduce((s, item) => s + item.price * item.qty, 0);
        return sum + itemsSum;
      }, 0);
      return {
        id: cat.id,
        name: cat.name,
        amount: catTotal,
      };
    });

    const maxCatAmount = Math.max(...categorySales.map((c) => c.amount), 1);

    return {
      totalRevenue,
      totalOrders: orders.length,
      totalProducts: products.length,
      uniqueCustomers,
      categorySales,
      maxCatAmount,
    };
  }, [orders, products, categoryOptions]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (
      emailInput.trim().toLowerCase() === DEMO_ADMIN_EMAIL &&
      passInput.trim() === DEMO_ADMIN_PASS
    ) {
      setLoginError("");
      onAdminLogin?.();
    } else {
      setLoginError("Invalid credentials. Use Demo Login or default credentials.");
    }
  };

  const handleProductSubmit = (e) => {
    e.preventDefault();
    const numericPrice = Number(productForm.price);
    if (!productForm.name.trim() || !numericPrice || numericPrice <= 0) return;

    const payload = {
      name: productForm.name.trim(),
      category: productForm.category,
      price: numericPrice,
      description:
        productForm.description.trim() ||
        "Curated daily essential selected for Cartify shoppers.",
      image: productForm.image.trim() || FALLBACK_IMG,
    };

    if (editingProductId) {
      onUpdateProduct?.(editingProductId, payload);
      setEditingProductId(null);
    } else {
      onAddProduct?.(payload);
    }
    setProductForm(emptyProductForm);
  };

  const handleEditClick = (prod) => {
    setEditingProductId(prod.id);
    setProductForm({
      name: prod.name || "",
      category: prod.category || "electronics",
      price: String(prod.price || ""),
      description: prod.description || "",
      image: prod.image || "",
    });
  };

  const handleCancelEdit = () => {
    setEditingProductId(null);
    setProductForm(emptyProductForm);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter((o) =>
    orderStatusFilter === "all" ? true : o.status === orderStatusFilter
  );

  const toggleSelectOrder = (orderId) => {
    setSelectedOrderIds((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  const toggleSelectAllVisible = () => {
    const visibleIds = filteredOrders.map((o) => o.id);
    const allSelected =
      visibleIds.length > 0 &&
      visibleIds.every((id) => selectedOrderIds.includes(id));

    if (allSelected) {
      setSelectedOrderIds((prev) =>
        prev.filter((id) => !visibleIds.includes(id))
      );
    } else {
      setSelectedOrderIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleBulkDelete = () => {
    if (selectedOrderIds.length === 0) return;
    onBulkDeleteOrders?.(selectedOrderIds);
    setSelectedOrderIds([]);
  };

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    const cleanCode = couponForm.code.trim().toUpperCase();
    const pct = Number(couponForm.discountPercent);
    const minOrd = Number(couponForm.minOrder) || 0;

    if (!cleanCode || !pct || pct < 1 || pct > 90) return;

    onAddCoupon?.({
      id: `cpn-${Date.now()}`,
      code: cleanCode,
      discountPercent: pct,
      minOrder: minOrd,
      active: true,
    });
    setCouponForm(emptyCouponForm);
  };

  if (!isAdminAuth) {
    return (
      <div className="max-w-md mx-auto px-4 py-20">
        <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#4A3020] p-7 space-y-6 cartify-card-shadow">
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-xl bg-[#342014] border border-[#5A3B27] flex items-center justify-center text-[#D4A359]">
              <Lock size={20} />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
                STORE MANAGEMENT
              </p>
              <h1 className="font-serif text-2xl font-bold">Admin Login</h1>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs text-[#D6C4B0]/80 mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                required
              />
            </div>

            <div>
              <label className="block text-xs text-[#D6C4B0]/80 mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={passInput}
                onChange={(e) => setPassInput(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                required
              />
            </div>

            {loginError && (
              <p className="text-xs text-red-400">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl cartify-btn-gold text-xs font-bold cursor-pointer"
            >
              Sign in to Dashboard
            </button>
          </form>

          <div className="pt-4 border-t border-[#382317] flex items-center justify-between gap-2">
            <span className="text-[11px] text-[#D6C4B0]/70">
              Quick preview access:
            </span>
            <button
              type="button"
              onClick={() => {
                setEmailInput(DEMO_ADMIN_EMAIL);
                setPassInput(DEMO_ADMIN_PASS);
                setLoginError("");
                onAdminLogin?.();
              }}
              className="px-3.5 py-2 rounded-xl cartify-btn-outline text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles size={13} className="text-[#D4A359]" />
              <span>Demo Login</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A359] font-semibold">
            CARTIFY CONTROL CENTER
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-1">
            Admin <span className="italic text-[#D4A359]">Dashboard</span>
          </h1>
        </div>

        <button
          onClick={onAdminLogout}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer self-start sm:self-auto ${
            darkMode
              ? "cartify-btn-outline"
              : "border border-[#CBB69C] bg-[#F3E9DC] text-[#24150D]"
          }`}
        >
          <LogOut size={15} />
          <span>Logout</span>
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "overview", label: "Overview", icon: LayoutDashboard },
          { id: "products", label: `Products (${products.length})`, icon: Package },
          { id: "orders", label: `Orders (${orders.length})`, icon: ShoppingBag },
          { id: "coupons", label: `Coupons (${coupons.length})`, icon: Tag },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 cursor-pointer transition-colors ${
                active
                  ? "cartify-btn-gold"
                  : darkMode
                  ? "bg-[#24150D] text-[#E6D7C3] border border-[#3B2619] hover:border-[#D4A359]"
                  : "bg-[#F3E9DC] text-[#24150D] border border-[#CBB69C] hover:border-[#8C6438]"
              }`}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* OVERVIEW TAB */}
      {activeTab === "overview" && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-5 cartify-card-shadow">
              <p className="text-[11px] uppercase tracking-wider text-[#D6C4B0]/70">
                Total Sales
              </p>
              <p className="text-2xl font-bold text-[#D4A359] mt-2">
                ৳{stats.totalRevenue.toLocaleString()}
              </p>
            </div>

            <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-5 cartify-card-shadow">
              <p className="text-[11px] uppercase tracking-wider text-[#D6C4B0]/70">
                Total Orders
              </p>
              <p className="text-2xl font-bold mt-2">{stats.totalOrders}</p>
            </div>

            <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-5 cartify-card-shadow">
              <p className="text-[11px] uppercase tracking-wider text-[#D6C4B0]/70">
                Active Products
              </p>
              <p className="text-2xl font-bold mt-2">{stats.totalProducts}</p>
            </div>

            <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-5 cartify-card-shadow">
              <p className="text-[11px] uppercase tracking-wider text-[#D6C4B0]/70">
                Customers
              </p>
              <p className="text-2xl font-bold mt-2">{stats.uniqueCustomers}</p>
            </div>
          </div>

          {/* Category Sales Breakdown */}
          <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-6 space-y-5 cartify-card-shadow">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl font-bold">
                Sales by Category
              </h2>
              <span className="text-xs text-[#D6C4B0]/70">
                Excludes cancelled orders
              </span>
            </div>

            <div className="space-y-4">
              {stats.categorySales.map((cat) => {
                const widthPct = Math.round((cat.amount / stats.maxCatAmount) * 100);
                return (
                  <div key={cat.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#FBF8F3]">
                        {cat.name}
                      </span>
                      <span className="text-[#D4A359] font-semibold">
                        ৳{cat.amount.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#160C07] overflow-hidden border border-[#352116]">
                      <div
                        className="h-full rounded-full bg-[#D4A359] transition-all duration-300"
                        style={{ width: `${cat.amount > 0 ? Math.max(widthPct, 6) : 0}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTS TAB */}
      {activeTab === "products" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add / Edit Product Form */}
          <form
            onSubmit={handleProductSubmit}
            className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-6 space-y-4 h-fit cartify-card-shadow"
          >
            <h2 className="font-serif text-xl font-bold">
              {editingProductId ? "Edit Product" : "Add New Product"}
            </h2>

            <div>
              <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                Product Name
              </label>
              <input
                type="text"
                value={productForm.name}
                onChange={(e) =>
                  setProductForm({ ...productForm, name: e.target.value })
                }
                placeholder="e.g. Wireless ANC Headphones"
                className="w-full px-3.5 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                  Category
                </label>
                <select
                  value={productForm.category}
                  onChange={(e) =>
                    setProductForm({ ...productForm, category: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                >
                  {categoryOptions.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                  Price (৳)
                </label>
                <input
                  type="number"
                  min="1"
                  value={productForm.price}
                  onChange={(e) =>
                    setProductForm({ ...productForm, price: e.target.value })
                  }
                  placeholder="1490"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                Image URL
              </label>
              <input
                type="text"
                value={productForm.image}
                onChange={(e) =>
                  setProductForm({ ...productForm, image: e.target.value })
                }
                placeholder="https://... (optional, fallback used if empty)"
                className="w-full px-3.5 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
              />
            </div>

            <div>
              <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                Description
              </label>
              <textarea
                rows={3}
                value={productForm.description}
                onChange={(e) =>
                  setProductForm({ ...productForm, description: e.target.value })
                }
                placeholder="Short product details..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
              />
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl cartify-btn-gold text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {editingProductId ? (
                  <>
                    <CheckCircle2 size={14} />
                    <span>Save Changes</span>
                  </>
                ) : (
                  <>
                    <Plus size={14} />
                    <span>Add Product</span>
                  </>
                )}
              </button>
              {editingProductId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="px-3.5 py-2.5 rounded-xl bg-[#352116] hover:bg-[#472D1E] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          {/* Product List + Delete */}
          <div className="lg:col-span-2 rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-6 space-y-4 cartify-card-shadow">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-bold">
                Store Products ({filteredProducts.length})
              </h2>
              <div className="relative w-full sm:w-64">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B89F82]"
                />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Filter products..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                />
              </div>
            </div>

            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {filteredProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[#1A0F09] border border-[#352116]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMG;
                      }}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{prod.name}</p>
                      <p className="text-[11px] text-[#D4A359]">
                        {prod.category} • ৳{Number(prod.price).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleEditClick(prod)}
                      aria-label={`Edit ${prod.name}`}
                      className="p-2 rounded-lg bg-[#2C1B12] hover:bg-[#3E271A] text-[#F3D299] cursor-pointer"
                    >
                      <Edit3 size={14} />
                    </button>
                    <button
                      onClick={() => onDeleteProduct?.(prod.id)}
                      aria-label={`Delete ${prod.name}`}
                      className="p-2 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-red-300 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ORDERS TAB */}
      {activeTab === "orders" && (
        <div className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-6 space-y-5 cartify-card-shadow">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {["all", "Pending", "Processing", "Delivered", "Cancelled"].map(
                (status) => (
                  <button
                    key={status}
                    onClick={() => setOrderStatusFilter(status)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
                      orderStatusFilter === status
                        ? "cartify-btn-gold"
                        : "bg-[#1A0F09] text-[#D6C4B0] border border-[#382317] hover:border-[#D4A359]"
                    }`}
                  >
                    {status === "all" ? "All Orders" : status}
                  </button>
                )
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedOrderIds.length > 0 && (
                <button
                  onClick={handleBulkDelete}
                  className="px-3.5 py-2 rounded-xl bg-red-950 hover:bg-red-900 text-red-200 border border-red-700/60 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Trash2 size={13} />
                  <span>Delete Selected ({selectedOrderIds.length})</span>
                </button>
              )}

              <button
                onClick={() => {
                  onClearCompletedOrders?.();
                  setSelectedOrderIds([]);
                }}
                className="px-3.5 py-2 rounded-xl bg-[#342014] hover:bg-[#462B1B] text-[#F3D299] border border-[#4E3220] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 size={13} />
                <span>Clear Completed</span>
              </button>
            </div>
          </div>

          {filteredOrders.length === 0 ? (
            <p className="text-xs text-[#D6C4B0]/70 py-8 text-center">
              No orders found in this filter. Place a test order from the cart
              to see it here.
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#D6C4B0]/80 pb-1">
                <input
                  type="checkbox"
                  checked={
                    filteredOrders.length > 0 &&
                    filteredOrders.every((o) => selectedOrderIds.includes(o.id))
                  }
                  onChange={toggleSelectAllVisible}
                  className="accent-[#D4A359] cursor-pointer"
                />
                <span>Select all visible orders</span>
              </div>

              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 rounded-xl bg-[#1A0F09] border border-[#352116] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={selectedOrderIds.includes(order.id)}
                      onChange={() => toggleSelectOrder(order.id)}
                      className="mt-1 accent-[#D4A359] cursor-pointer"
                    />
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-[#D4A359]">
                          #{order.id}
                        </span>
                        <span className="text-xs font-semibold">
                          {order.customerName || "Guest Shopper"}
                        </span>
                        <span className="text-[11px] text-[#D6C4B0]/65">
                          • {order.createdAt || "Just now"}
                        </span>
                      </div>
                      <p className="text-xs text-[#D6C4B0]/80">
                        {(order.items || [])
                          .map((i) => `${i.name} (x${i.qty})`)
                          .join(", ")}
                      </p>
                      <p className="text-xs font-bold text-[#FBF8F3]">
                        Total: ৳{Number(order.total || 0).toLocaleString()}
                        {order.couponCode ? ` • Coupon: ${order.couponCode}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrderStatus?.(order.id, e.target.value)
                      }
                      className="px-3 py-1.5 rounded-lg bg-[#26160D] border border-[#452C1D] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>

                    <button
                      onClick={() => {
                        onDeleteOrder?.(order.id);
                        setSelectedOrderIds((prev) =>
                          prev.filter((id) => id !== order.id)
                        );
                      }}
                      aria-label={`Delete order ${order.id}`}
                      className="p-2 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-red-300 cursor-pointer"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* COUPONS TAB */}
      {activeTab === "coupons" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form
            onSubmit={handleCouponSubmit}
            className="rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-6 space-y-4 h-fit cartify-card-shadow"
          >
            <h2 className="font-serif text-xl font-bold">Create Coupon</h2>

            <div>
              <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                Coupon Code
              </label>
              <input
                type="text"
                value={couponForm.code}
                onChange={(e) =>
                  setCouponForm({ ...couponForm, code: e.target.value })
                }
                placeholder="e.g. WELCOME20"
                className="w-full px-3.5 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] uppercase focus:outline-none focus:border-[#D4A359]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                  Discount (%)
                </label>
                <input
                  type="number"
                  min="1"
                  max="90"
                  value={couponForm.discountPercent}
                  onChange={(e) =>
                    setCouponForm({
                      ...couponForm,
                      discountPercent: e.target.value,
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                  required
                />
              </div>

              <div>
                <label className="block text-xs text-[#D6C4B0]/80 mb-1">
                  Min Order (৳)
                </label>
                <input
                  type="number"
                  min="0"
                  value={couponForm.minOrder}
                  onChange={(e) =>
                    setCouponForm({ ...couponForm, minOrder: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#1A0F09] border border-[#3E281B] text-xs text-[#FBF8F3] focus:outline-none focus:border-[#D4A359]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl cartify-btn-gold text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Plus size={14} />
              <span>Add Coupon</span>
            </button>
          </form>

          <div className="lg:col-span-2 rounded-2xl bg-[#24150D] text-[#FBF8F3] border border-[#3B2619] p-6 space-y-3 cartify-card-shadow">
            <h2 className="font-serif text-xl font-bold mb-2">
              Manage Coupons ({coupons.length})
            </h2>

            {coupons.map((cpn) => (
              <div
                key={cpn.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-[#1A0F09] border border-[#352116]"
              >
                <div>
                  <p className="text-xs font-bold text-[#D4A359]">{cpn.code}</p>
                  <p className="text-[11px] text-[#D6C4B0]/75">
                    {cpn.discountPercent}% off
                    {cpn.minOrder > 0
                      ? ` • Min order ৳${Number(cpn.minOrder).toLocaleString()}`
                      : " • No minimum order"}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleCoupon?.(cpn.id)}
                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold cursor-pointer ${
                      cpn.active
                        ? "bg-emerald-950/70 text-emerald-300 border border-emerald-700/50"
                        : "bg-[#2B1B12] text-[#B89F82] border border-[#422B1E]"
                    }`}
                  >
                    {cpn.active ? "Active" : "Inactive"}
                  </button>

                  <button
                    onClick={() => onDeleteCoupon?.(cpn.id)}
                    aria-label={`Delete coupon ${cpn.code}`}
                    className="p-2 rounded-lg bg-red-950/60 hover:bg-red-900/80 text-red-300 cursor-pointer"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
