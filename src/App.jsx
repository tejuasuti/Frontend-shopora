import React, { useEffect, useMemo, useState } from "react";
import { BrowserRouter, Link, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Eye,
  EyeOff,
  Heart,
  Home,
  LockKeyhole,
  Mail,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Trash2,
  User,
  X,
  CreditCard,
  Truck,
  ShieldCheck,
  Upload,
  Edit2,
  Package,
  Layers,
  SlidersHorizontal,
  RefreshCw,
  QrCode
} from "lucide-react";
import {
  CreateAccountPage,
  ForgotPasswordPage,
  ResetPasswordPage,
  VerifyOtpPage
} from "./pages/AuthRecovery/ForgotPasswordFlow";
import ShoppingAssistant from "./components/ShoppingAssistant/ShoppingAssistant";
import "./App.css";

// ─────────────────────────────────────────────────────────────
// Initial Curated Assets & Fallback Catalog
// ─────────────────────────────────────────────────────────────
const images = {
  hero: "https://images.pexels.com/photos/13131123/pexels-photo-13131123.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1200&w=1000",
  studio: "https://images.pexels.com/photos/9489282/pexels-photo-9489282.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=800",
  woman: "https://images.pexels.com/photos/29816398/pexels-photo-29816398.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1000&w=800",
  black: "https://images.unsplash.com/photo-1610686499951-6092ab581bdc?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  white: "https://images.unsplash.com/photo-1581078369537-0834934ab127?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
  tan: "https://images.unsplash.com/photo-1654463313125-20ac01f54613?crop=entropy&cs=srgb&fm=jpg&q=85&w=900",
};

const initialDefaultProducts = [
  // Men's Fashion
  { id: "linen-overshirt", name: "The Linen Overshirt", brand: "AUREL", category: "Men", price: 2499, original: 3999, rating: 4.8, image: images.tan, color: "Sand", sizes: ["S", "M", "L", "XL"], stock: 35, description: "Crafted from breathable pure European linen with relaxed collar and horn-tone buttons. Designed for casual layering in warm weather." },
  { id: "city-denim", name: "City Denim Set", brand: "FORM", category: "Men", price: 2199, original: 3299, rating: 4.6, image: images.black, color: "Charcoal", sizes: ["S", "M", "L", "XL", "XXL"], stock: 28, description: "Heavyweight washed cotton denim jacket with twin chest pockets and matched straight cut." },
  { id: "weekend-shirt", name: "Weekend Shirt", brand: "FORM", category: "Men", price: 1799, original: 2799, rating: 4.4, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=compress&cs=tinysrgb&w=900", color: "Terracotta", sizes: ["S", "M", "L", "XL"], stock: 40, description: "Textured casual cotton twill shirt with garment-dyed finish. Soft hand-feel and easy regular fit." },
  { id: "tailored-blazer-men", name: "Italian Wool Blend Blazer", brand: "AUREL", category: "Men", price: 5499, original: 8999, rating: 4.9, image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=compress&cs=tinysrgb&w=900", color: "Navy", sizes: ["38", "40", "42", "44"], stock: 15, description: "Sharp deconstructed blazer crafted from wool blend with notched lapels and dual back vents." },
  { id: "pleated-trouser-men", name: "Pleated Relaxed Trousers", brand: "STUDIO", category: "Men", price: 2299, original: 3499, rating: 4.7, image: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?auto=compress&cs=tinysrgb&w=900", color: "Olive", sizes: ["30", "32", "34", "36"], stock: 25, description: "Contemporary double-pleated trousers with clean front taper and concealed hook closure." },
  { id: "knit-polo-men", name: "Merino Knit Polo", brand: "AUREL", category: "Men", price: 1999, original: 2999, rating: 4.5, image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=compress&cs=tinysrgb&w=900", color: "Taupe", sizes: ["S", "M", "L", "XL"], stock: 20, description: "Ultra-fine gauge knit polo shirt with ribbed trims and open collar for smart-casual dressing." },

  // Women's Fashion
  { id: "olive-midi", name: "Olive Column Dress", brand: "NOMA", category: "Women", price: 3299, original: 4999, rating: 4.7, image: images.studio, color: "Olive", sizes: ["S", "M", "L"], stock: 22, description: "Sleek column silhouette with clean square neckline and subtle back slit. Made from midweight drape fabric." },
  { id: "soft-knit", name: "Soft Knit Co-ord", brand: "MUSE", category: "Women", price: 2899, original: 4499, rating: 4.9, image: images.white, color: "Ivory", sizes: ["S", "M", "L", "XL"], stock: 30, description: "Two-piece cozy knit pairing featuring a slouchy mock-neck jumper and wide-leg knit bottoms." },
  { id: "green-edit", name: "The Green Edit Silk Maxi", brand: "NOMA", category: "Women", price: 3899, original: 5999, rating: 4.8, image: images.woman, color: "Forest", sizes: ["S", "M", "L"], stock: 18, description: "Flowing fluid maxi dress with gathered waist detail and draped sleeves in rich jewel forest tone." },
  { id: "floral-wrap-dress", name: "Botanical Floral Wrap Dress", brand: "MUSE", category: "Women", price: 2699, original: 4199, rating: 4.7, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=compress&cs=tinysrgb&w=900", color: "Rose", sizes: ["XS", "S", "M", "L"], stock: 24, description: "Romantic wrap dress in hand-drawn botanical print with tie-side waist and flutter hemline." },
  { id: "satin-slip-dress", name: "Champagne Satin Slip Dress", brand: "NOMA", category: "Women", price: 3499, original: 5299, rating: 4.8, image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=compress&cs=tinysrgb&w=900", color: "Champagne", sizes: ["S", "M", "L"], stock: 16, description: "Bias-cut satin slip dress that hugs natural contours. Features delicate spaghetti straps and cowl neckline." },
  { id: "linen-trench-women", name: "Oversized Linen Trench", brand: "AUREL", category: "Women", price: 4299, original: 6499, rating: 4.9, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=compress&cs=tinysrgb&w=900", color: "Camel", sizes: ["S", "M", "L"], stock: 12, description: "Dramatic lightweight trench coat crafted from unlined heavy linen with storm flap and storm collar." },

  // Footwear
  { id: "forest-runner", name: "Forest Runner Sneakers", brand: "FORM", category: "Footwear", price: 2799, original: 3999, rating: 4.7, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=compress&cs=tinysrgb&w=900", color: "Forest", sizes: ["6", "7", "8", "9", "10", "11"], stock: 35, description: "Engineered mesh running sneaker with sculpted shock-absorbent midsole and gum rubber tread." },
  { id: "leather-loafers", name: "Classic Penny Loafers", brand: "OBJECTS", category: "Footwear", price: 3899, original: 5999, rating: 4.8, image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=compress&cs=tinysrgb&w=900", color: "Cognac", sizes: ["7", "8", "9", "10", "11"], stock: 20, description: "Hand-stitched full grain Italian leather penny loafers with stacked leather heel and cushioned insole." },
  { id: "strappy-heels", name: "Minimalist Block Heels", brand: "MUSE", category: "Footwear", price: 3199, original: 4799, rating: 4.6, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=compress&cs=tinysrgb&w=900", color: "Alabaster", sizes: ["5", "6", "7", "8", "9"], stock: 25, description: "Square-toe sandals with slender tubular straps and cushioned 2.5-inch architectural block heel." },
  { id: "chelsea-boots", name: "Heritage Chelsea Boots", brand: "FORM", category: "Footwear", price: 4499, original: 6999, rating: 4.9, image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?auto=compress&cs=tinysrgb&w=900", color: "Black", sizes: ["7", "8", "9", "10", "11"], stock: 18, description: "Supple waxed leather Chelsea boots with elasticated side gussets and lugged commuter outsole." },
  { id: "canvas-low-top", name: "Vintage Canvas Low-Top", brand: "OBJECTS", category: "Footwear", price: 1899, original: 2699, rating: 4.5, image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=compress&cs=tinysrgb&w=900", color: "Off-White", sizes: ["6", "7", "8", "9", "10"], stock: 45, description: "Durable cotton canvas sneakers with vulcanized rubber foxing and cushioned ortholite footbed." },

  // Kids' Collection
  { id: "everyday-set", name: "Everyday Ease Set", brand: "MUSE", category: "Kids", price: 1299, original: 1899, rating: 4.6, image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=compress&cs=tinysrgb&w=900", color: "Cream", sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], stock: 30, description: "Ultra-soft waffle knit organic cotton sweatshirt and matching drawstring joggers for all-day play." },
  { id: "kids-denim-jacket", name: "Junior Denim Trucker Jacket", brand: "FORM", category: "Kids", price: 1699, original: 2499, rating: 4.8, image: "https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=compress&cs=tinysrgb&w=900", color: "Washed Blue", sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"], stock: 25, description: "Durable pure cotton denim jacket with brass snap buttons and cozy relaxed fit." },
  { id: "kids-party-dress", name: "Girls Embroidered Party Dress", brand: "MUSE", category: "Kids", price: 1899, original: 2999, rating: 4.9, image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=compress&cs=tinysrgb&w=900", color: "Blush Pink", sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"], stock: 22, description: "Tiered tulle frock with delicate floral embroidery on bodice and satin ribbon waist sash." },
  { id: "kids-linen-shirt", name: "Boys Resort Collar Linen Shirt", brand: "AUREL", category: "Kids", price: 1199, original: 1799, rating: 4.5, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=compress&cs=tinysrgb&w=900", color: "Sage", sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"], stock: 28, description: "Breathable linen-cotton blend shirt with camp collar and lightweight mother-of-pearl buttons." },

  // Accessories
  { id: "daily-tote", name: "Daily Carry Tote", brand: "OBJECTS", category: "Accessories", price: 1599, original: 2499, rating: 4.5, image: images.hero, color: "Forest", sizes: ["One size"], stock: 40, description: "Structured heavy canvas tote with genuine leather handles, interior padded laptop divider, and magnetic closure." },
  { id: "minimal-leather-watch", name: "Chronometer 40mm Minimal Watch", brand: "OBJECTS", category: "Accessories", price: 4999, original: 7999, rating: 4.9, image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=compress&cs=tinysrgb&w=900", color: "Silver / Tan", sizes: ["One size"], stock: 15, description: "Surgical grade 316L stainless steel case with sapphire crystal glass and interchangeable vegetable-tanned leather band." },
  { id: "sunglasses-aviator", name: "Handmade Acetate Sunglasses", brand: "FORM", category: "Accessories", price: 2899, original: 4299, rating: 4.7, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=compress&cs=tinysrgb&w=900", color: "Tortoise", sizes: ["One size"], stock: 25, description: "Custom Italian acetate frame fitted with polarized UV400 lenses and 5-barrel German hinges." }
];

const initialDefaultOrders = [
  {
    id: "SHP-240821",
    customer: { name: "Alex Morgan", email: "alex.morgan@email.com", phone: "+91 98765 43210" },
    deliveryAddress: {
      fullName: "Alex Morgan",
      mobile: "+91 98765 43210",
      address: "Flat 402, Green Glen Residency, Outer Ring Road",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560103"
    },
    items: [
      { id: "linen-overshirt", name: "The Linen Overshirt", brand: "AUREL", price: 2499, quantity: 1, size: "L", color: "Sand", image: images.tan },
      { id: "daily-tote", name: "Daily Carry Tote", brand: "OBJECTS", price: 1599, quantity: 1, size: "One size", color: "Forest", image: images.hero }
    ],
    subtotal: 4098,
    deliveryCharge: 0,
    discount: 0,
    total: 4098,
    paymentMethod: "UPI",
    paymentStatus: "Paid",
    status: "Delivered",
    createdAt: "2026-08-21T10:30:00.000Z"
  },
  {
    id: "SHP-241105",
    customer: { name: "Alex Morgan", email: "alex.morgan@email.com", phone: "+91 98765 43210" },
    deliveryAddress: {
      fullName: "Alex Morgan",
      mobile: "+91 98765 43210",
      address: "Flat 402, Green Glen Residency, Outer Ring Road",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560103"
    },
    items: [
      { id: "olive-midi", name: "Olive Column Dress", brand: "NOMA", price: 3299, quantity: 1, size: "M", color: "Olive", image: images.studio }
    ],
    subtotal: 3299,
    deliveryCharge: 0,
    discount: 0,
    total: 3299,
    paymentMethod: "Credit Card",
    paymentStatus: "Paid",
    status: "Shipped",
    createdAt: "2026-11-05T14:15:00.000Z"
  }
];

// ─────────────────────────────────────────────────────────────
// Shared Utility Functions & Components
// ─────────────────────────────────────────────────────────────
function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <span />
    </span>
  );
}

function Logo() {
  return (
    <Link to="/shop" className="logo" data-testid="shopora-logo">
      <BrandMark />
      <span>SHOPORA</span>
    </Link>
  );
}

const money = (value) => `₹${Number(value || 0).toLocaleString("en-IN")}`;

// Helper to normalize category name matching (handles "Men" / "Men's Fashion", etc.)
const normalizeCategory = (cat) => {
  if (!cat) return "";
  const lower = cat.toLowerCase();
  if (lower.includes("men") && !lower.includes("women")) return "Men";
  if (lower.includes("women")) return "Women";
  if (lower.includes("kid")) return "Kids";
  if (lower.includes("footwear") || lower.includes("shoe")) return "Footwear";
  if (lower.includes("access")) return "Accessories";
  return cat;
};

// Auth session helpers
const getActiveSessionUser = () => {
  try {
    const raw =
      localStorage.getItem("shopora_user_session") ||
      sessionStorage.getItem("shopora_user_session");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const clearAuthSession = () => {
  localStorage.removeItem("shopora_token");
  localStorage.removeItem("shopora_user_session");
  sessionStorage.removeItem("shopora_token");
  sessionStorage.removeItem("shopora_user_session");
};

// ─────────────────────────────────────────────────────────────
// 1. LoginPage Component (EXACT ORIGINAL DESIGN & VISUALS)
// ─────────────────────────────────────────────────────────────
function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const resetBanner = location.state?.passwordResetSuccess || "";

  const submit = async (e) => {
    e.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !password) {
      setError("Please enter both your email and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.post("/api/auth/login", {
        email: normalizedEmail,
        password
      });
      const userObj = data.user || { email: normalizedEmail };
      clearAuthSession();
      const storage = remember ? localStorage : sessionStorage;
      if (data.token) {
        storage.setItem("shopora_token", data.token);
      }
      storage.setItem("shopora_user_session", JSON.stringify(userObj));
      navigate("/shop");
    } catch (err) {
      const msg =
        err.response?.data?.error ||
        "Unable to reach authentication server. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-shell" data-testid="login-page">
      <section className="visual-panel">
        <div className="visual-noise" />
        <div className="visual-topline">
          <span>EST. 2024</span>
          <span>CURATED DAILY</span>
        </div>
        <motion.div
          className="hero-photo-wrap"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 1.15, ease: [0.77, 0, 0.18, 1], delay: 0.15 }}
        >
          <motion.img
            src={images.hero}
            alt="Curated handbags in a modern boutique"
            initial={{ scale: 1.18 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.8 }}
          />
          <div className="photo-wash" />
        </motion.div>
        <div className="visual-copy">
          <p className="eyebrow">SHOP THE FEELING</p>
          <h1>
            Your Style,<br />
            <em>Your Story.</em>
          </h1>
          <p className="visual-subtitle">
            Discover products you love.<br />
            Shop smarter, live better.
          </p>
        </div>
        <div className="visual-footer">
          <span>SCROLL TO EXPLORE</span>
          <ArrowRight size={16} />
        </div>
      </section>

      <section className="form-panel">
        <div className="form-inner">
          <Logo />
          <div className="form-heading">
            <p className="eyebrow dark-eyebrow">MEMBER ACCESS</p>
            <h2>
              Welcome back<span>!</span>
            </h2>
            <p>Sign in to continue your shopping journey.</p>
          </div>
          <form onSubmit={submit} noValidate data-testid="login-form">
            <label className="field-label" htmlFor="email">
              Email Address or Username
            </label>
            <div className="input-wrap">
              <Mail size={17} />
              <input
                id="email"
                data-testid="email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or username"
              />
            </div>
            <label className="field-label" htmlFor="password">
              Password
            </label>
            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input
                id="password"
                data-testid="password-input"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="icon-button"
                onClick={() => setShow(!show)}
                data-testid="password-visibility-toggle"
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="form-options">
              <label className="remember">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  data-testid="remember-me-checkbox"
                />
                <span className="checkbox-mark" />
                Remember me
              </label>
              <Link to="/forgot-password" data-testid="forgot-password-link">
                Forgot password?
              </Link>
            </div>
            {resetBanner && (
              <p className="form-message success" data-testid="login-reset-success">
                {resetBanner}
              </p>
            )}
            {error && (
              <p className="form-message error" data-testid="login-error-message">
                {error}
              </p>
            )}
            <button className="primary-button" type="submit" disabled={loading} data-testid="sign-in-button">
              {loading ? "Signing In..." : "Sign In"} <ArrowUpRight size={18} />
            </button>
          </form>
          <div className="divider">
            <span />OR CONTINUE WITH<span />
          </div>
          <Link to="/google-sign-in" className="google-button" data-testid="google-sign-in-button">
            <span className="google-g">G</span>Continue with Google
          </Link>
          <p className="register-prompt">
            Don&apos;t have an account?{" "}
            <Link to="/create-account" data-testid="create-account-link">
              Create Account
            </Link>
          </p>
          <p className="legal-copy">
            By continuing, you agree to our <a href="#terms">Terms</a> and{" "}
            <a href="#privacy">Privacy Policy</a>.
          </p>
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Store Navigation Component
// ─────────────────────────────────────────────────────────────
function StoreNav({ cartCount, wishlistCount, onSearch }) {
  const [menu, setMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeUser, setActiveUser] = useState(getActiveSessionUser);
  const navigate = useNavigate();

  const navLinks = (
    <>
      <Link to="/shop" data-testid="nav-home">Home</Link>
      <Link to="/category/Men" data-testid="nav-men">Men's Fashion</Link>
      <Link to="/category/Women" data-testid="nav-women">Women's Fashion</Link>
      <Link to="/category/Kids" data-testid="nav-kids">Kids' Collection</Link>
      <Link to="/category/Footwear" data-testid="nav-footwear">Footwear</Link>
      <Link to="/category/Accessories" data-testid="nav-accessories">Accessories</Link>
    </>
  );

  return (
    <header className="store-nav">
      <Logo />
      <nav className="desktop-nav">{navLinks}</nav>
      <div className="search-box">
        <Search size={16} />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch(e.target.value);
          }}
          placeholder="Search the edit"
          data-testid="product-search-input"
        />
      </div>
      <div className="nav-actions">
        <Link to="/wishlist" className="nav-icon" data-testid="nav-wishlist" title="Wishlist">
          <Heart size={19} />
          {wishlistCount > 0 && <b>{wishlistCount}</b>}
        </Link>
        <Link to="/cart" className="nav-icon" data-testid="nav-cart" title="Shopping Bag">
          <ShoppingBag size={20} />
          {cartCount > 0 && <b>{cartCount}</b>}
        </Link>
        <div className="profile-menu">
          <button
            className="nav-icon"
            onClick={() => setMenu(!menu)}
            data-testid="profile-menu-button"
            title="Account & Admin"
          >
            <User size={19} />
            <ChevronDown size={13} />
          </button>
          {menu && (
            <div className="menu-popover" onClick={() => setMenu(false)}>
              {activeUser ? (
                <>
                  <span className="menu-account-name">{activeUser.name || activeUser.email}</span>
                  <Link to="/profile" data-testid="profile-link">My Profile</Link>
                  <Link to="/orders" data-testid="orders-link">My Orders</Link>
                  <Link to="/admin" style={{ color: "var(--forest)", fontWeight: 700 }}>
                    Admin Portal
                  </Link>
                  <button
                    onClick={() => {
                      clearAuthSession();
                      setActiveUser(null);
                      navigate("/");
                    }}
                    data-testid="logout-button"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/" data-testid="profile-sign-in-link">Sign In</Link>
                  <Link to="/create-account" data-testid="profile-create-account-link">
                    Create Account
                  </Link>
                </>
              )}
            </div>
          )}
        </div>
        <button
          className="mobile-menu"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="mobile-menu-button"
          aria-label="Open navigation"
        >
          {mobileOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      {mobileOpen && (
        <nav className="mobile-drawer" data-testid="mobile-navigation" onClick={() => setMobileOpen(false)}>
          {navLinks}
          <Link to="/wishlist">Wishlist ({wishlistCount})</Link>
          <Link to="/cart">Shopping bag ({cartCount})</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/admin" style={{ fontWeight: "bold" }}>Admin Portal</Link>
        </nav>
      )}
    </header>
  );
}

// ─────────────────────────────────────────────────────────────
// 3. Compact ProductCard & ProductGrid (OPTIMIZED IMAGE SIZE)
// ─────────────────────────────────────────────────────────────
function ProductCard({ product, onCart, onWish, wished }) {
  const discountPercent = Math.round((1 - product.price / product.original) * 100);

  return (
    <motion.article
      className="product-card"
      whileHover={{ y: -4 }}
      data-testid={`product-card-${product.id}`}
    >
      <Link to={`/product/${product.id}`} className="product-image">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />
        {discountPercent > 0 && (
          <span className="discount-badge">{discountPercent}% OFF</span>
        )}
      </Link>
      <button
        className={`wish-button ${wished ? "active" : ""}`}
        onClick={() => onWish(product)}
        data-testid={`wishlist-${product.id}`}
        aria-label="Save to wishlist"
      >
        <Heart size={15} fill={wished ? "currentColor" : "none"} />
      </button>
      <div className="product-info">
        <p className="product-brand">{product.brand}</p>
        <Link to={`/product/${product.id}`} className="product-name" title={product.name}>
          {product.name}
        </Link>
        <div className="product-price">
          <strong>{money(product.price)}</strong>
          {product.original > product.price && (
            <del>{money(product.original)}</del>
          )}
          <span>
            <Star size={11} fill="currentColor" /> {product.rating || 4.7}
          </span>
        </div>
        <button
          className="small-cart"
          onClick={() => onCart(product)}
          data-testid={`add-cart-${product.id}`}
        >
          Add to cart <Plus size={13} />
        </button>
      </div>
    </motion.article>
  );
}

function ProductGrid({ items, onCart, onWish, wishlist, title = "The edit" }) {
  return (
    <section className="product-section" data-testid="product-grid">
      <div className="section-heading">
        <div>
          <p className="eyebrow dark-eyebrow">SHOPORA SELECTS</p>
          <h2>{title}</h2>
        </div>
        <span>{items.length} pieces</span>
      </div>
      {items.length ? (
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onCart={onCart}
              onWish={onWish}
              wished={wishlist.some((w) => w.id === p.id)}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state" data-testid="empty-category-state">
          <h2>No pieces here yet.</h2>
          <Link className="text-link" to="/shop">
            Return to the edit
          </Link>
        </div>
      )}
    </section>
  );
}

// ─────────────────────────────────────────────────────────────
// 4. HomePage Component (EXACT HOMEPAGE DESIGN)
// ─────────────────────────────────────────────────────────────
function HomePage({ products, onCart, onWish, wishlist, search }) {
  const shown = search
    ? products.filter((p) =>
        `${p.name} ${p.brand} ${p.category} ${p.description || ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : products;

  return (
    <main className="shop-page">
      <section className="shop-hero">
        <div className="shop-hero-copy">
          <p className="eyebrow">THE NEW SEASON / 01</p>
          <h1>
            Discover your<br />
            <em>perfect style.</em>
          </h1>
          <p>Fashion that matches your personality.</p>
          <Link className="hero-button" to="/category/Women" data-testid="shop-now-button">
            Shop now <ArrowUpRight size={17} />
          </Link>
        </div>
        <img src={images.woman} alt="New season fashion edit" />
        <div className="hero-stamp">
          SHOPORA<br />
          <span>NEW / 2025</span>
        </div>
      </section>

      <div className="marquee">
        <span>
          YOUR DAILY EDIT&nbsp; / &nbsp;MADE TO BE YOURS&nbsp; / &nbsp;YOUR DAILY EDIT&nbsp; / &nbsp;MADE TO BE YOURS&nbsp; / &nbsp;
        </span>
      </div>

      <section className="category-strip">
        <div className="section-heading">
          <div>
            <p className="eyebrow dark-eyebrow">FIND YOUR FREQUENCY</p>
            <h2>Shop by category</h2>
          </div>
          <Link to="/category/Accessories">
            View all <ArrowRight size={16} />
          </Link>
        </div>
        <div className="category-grid">
          {[
            { name: "Women", label: "Women's Fashion", cls: "tile-0" },
            { name: "Men", label: "Men's Fashion", cls: "tile-1" },
            { name: "Kids", label: "Kids' Collection", cls: "tile-2" },
            { name: "Footwear", label: "Footwear", cls: "tile-3" },
          ].map((cat) => (
            <Link
              to={`/category/${cat.name}`}
              className={`category-tile ${cat.cls}`}
              key={cat.name}
              data-testid={`category-${cat.name.toLowerCase()}-tile`}
            >
              <span>{cat.label}</span>
              <ArrowUpRight size={18} />
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <ProductGrid
        items={shown.slice(0, 5)}
        onCart={onCart}
        onWish={onWish}
        wishlist={wishlist}
        title={search ? "Search results" : "Trending now"}
      />

      <section className="offer-banner">
        <div>
          <p className="eyebrow">A LITTLE SOMETHING EXTRA</p>
          <h2>
            Good style<br />
            <em>goes further.</em>
          </h2>
        </div>
        <p>
          Enjoy complimentary delivery on your first order.<br />
          Use code <strong>FIRSTEDIT</strong>
        </p>
        <Link to="/category/Women" data-testid="offer-shop-button">
          Shop the offer <ArrowRight size={17} />
        </Link>
      </section>

      {/* New Arrivals */}
      <ProductGrid
        items={products.slice(5, 15)}
        onCart={onCart}
        onWish={onWish}
        wishlist={wishlist}
        title="New arrivals"
      />
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 5. ListingPage Component
// ─────────────────────────────────────────────────────────────
function ListingPage({ products, onCart, onWish, wishlist }) {
  const { category } = useParams();
  const [sort, setSort] = useState("Popular");
  const normalizedRequested = normalizeCategory(category);

  const list = useMemo(() => {
    let output = products.filter(
      (p) => normalizeCategory(p.category) === normalizedRequested
    );
    if (sort === "Price: Low to High") output = [...output].sort((a, b) => a.price - b.price);
    if (sort === "Price: High to Low") output = [...output].sort((a, b) => b.price - a.price);
    if (sort === "Rating") output = [...output].sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return output;
  }, [category, products, sort, normalizedRequested]);

  const categoryTitles = {
    Men: "Men's Fashion",
    Women: "Women's Fashion",
    Kids: "Kids' Collection",
    Footwear: "Footwear",
    Accessories: "Accessories"
  };

  const displayName = categoryTitles[normalizedRequested] || category;

  return (
    <main className="listing-page">
      <div className="listing-header">
        <div>
          <p className="eyebrow dark-eyebrow">SHOPORA / CATEGORY</p>
          <h1>{displayName}</h1>
          <p>Carefully selected dresses and pieces tailored for modern everyday living.</p>
          
          {/* Category Filter Pills */}
          <div className="category-pills">
            {["Men", "Women", "Kids", "Footwear", "Accessories"].map((cat) => (
              <Link
                key={cat}
                to={`/category/${cat}`}
                className={`category-pill ${normalizeCategory(cat) === normalizedRequested ? "active" : ""}`}
              >
                {categoryTitles[cat] || cat}
              </Link>
            ))}
          </div>
        </div>
        <div className="listing-tools">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            data-testid="sort-select"
          >
            <option>Popular</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Rating</option>
          </select>
        </div>
      </div>
      <ProductGrid
        items={list}
        onCart={onCart}
        onWish={onWish}
        wishlist={wishlist}
        title={`${displayName} edit`}
      />
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 6. ProductDetailsPage Component
// ─────────────────────────────────────────────────────────────
function ProductPage({ products, onCart, onWish, wishlist }) {
  const { id } = useParams();
  const product = products.find((p) => p.id === id) || products[0];
  const [size, setSize] = useState(product?.sizes ? product.sizes[0] : "M");
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(product?.color || "Standard");

  if (!product) {
    return <main className="detail-page"><p>Product not found.</p></main>;
  }

  const discountPercent = Math.round((1 - product.price / product.original) * 100);

  return (
    <main className="detail-page">
      <Link to="/shop" className="back-link">
        <ArrowLeft size={16} /> Back to the edit
      </Link>
      <div className="detail-layout">
        <div className="detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="detail-copy">
          <p className="product-brand">{product.brand} / NEW SEASON</p>
          <h1>{product.name}</h1>
          <div className="detail-rating">
            <Star size={14} fill="currentColor" /> {product.rating || 4.8}{" "}
            <span>· {product.reviews || 24} customer reviews</span>
          </div>
          <div className="detail-price">
            <strong>{money(product.price)}</strong>
            {product.original > product.price && (
              <del>{money(product.original)}</del>
            )}
            {discountPercent > 0 && <span>{discountPercent}% off</span>}
          </div>
          <p className="detail-description">
            {product.description ||
              "An everyday essential with a considered silhouette. Cut for ease, made to move with you from first coffee to last light."}
          </p>

          <div className="option-row">
            <span>
              Colour <b>{color}</b>
            </span>
            <div className="color-dots">
              <button
                className="color-dot forest"
                onClick={() => setColor(product.color || "Forest")}
                data-testid="color-forest"
                title={product.color}
              />
              <button
                className="color-dot stone"
                onClick={() => setColor("Natural Stone")}
                data-testid="color-stone"
                title="Natural Stone"
              />
            </div>
          </div>

          <div className="option-row">
            <span>
              Size <a href="#size-guide" onClick={(e) => { e.preventDefault(); alert("Standard True-to-Size fit. Order your usual size."); }}>Size guide</a>
            </span>
            <div className="size-row">
              {(product.sizes || ["S", "M", "L", "XL"]).map((s) => (
                <button
                  className={size === s ? "selected" : ""}
                  onClick={() => setSize(s)}
                  key={s}
                  data-testid={`size-${s}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="buy-row">
            <div className="quantity">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                data-testid="quantity-decrease"
              >
                <Minus size={15} />
              </button>
              <span>{qty}</span>
              <button
                onClick={() => setQty(qty + 1)}
                data-testid="quantity-increase"
              >
                <Plus size={15} />
              </button>
            </div>
            <button
              className="primary-button"
              onClick={() => onCart(product, qty, size, color)}
              data-testid="detail-add-cart"
            >
              Add to cart <ShoppingBag size={17} />
            </button>
            <button
              className="outline-button"
              onClick={() => onCart(product, qty, size, color, true)}
              data-testid="buy-now-button"
            >
              Buy now
            </button>
          </div>

          <button
            className={`detail-wish ${
              wishlist.some((w) => w.id === product.id) ? "active" : ""
            }`}
            onClick={() => onWish(product)}
            data-testid="detail-wishlist"
          >
            <Heart size={16} /> Save to wishlist
          </button>

          <div className="specs">
            <span>Details & Availability</span>
            <p>
              In Stock: {product.stock || 25} available · Relaxed fit · Soft-touch finish · Fast delivery
            </p>
          </div>
        </div>
      </div>

      <ProductGrid
        items={products.filter((p) => p.id !== product.id).slice(0, 5)}
        onCart={onCart}
        onWish={onWish}
        wishlist={wishlist}
        title="You may also like"
      />
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 7. Full 5-Step Checkout Process
// ─────────────────────────────────────────────────────────────
function CheckoutPage({ cart, updateQty, remove, onOrderComplete }) {
  const navigate = useNavigate();
  // 1: Cart, 2: Address, 3: Summary, 4: Payment, 5: Confirmation
  const [currentStep, setCurrentStep] = useState(1);

  // Address state
  const [address, setAddress] = useState(() => {
    const saved = localStorage.getItem("shopora_saved_address");
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return {
      fullName: "Alex Morgan",
      mobile: "+91 98765 43210",
      houseAddress: "Flat 402, Green Glen Residency, Outer Ring Road",
      city: "Bengaluru",
      state: "Karnataka",
      pincode: "560103",
      saveAddress: true
    };
  });

  // Payment state
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("alex@okaxis");
  const [showQrCode, setShowQrCode] = useState(false);
  const [cardData, setCardData] = useState({
    cardNumber: "4532 •••• •••• 8821",
    holderName: "Alex Morgan",
    expiry: "09/28",
    cvv: "•••"
  });
  const [netBank, setNetBank] = useState("HDFC");
  const [isProcessing, setIsProcessing] = useState(false);

  // Confirmed order state
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Calculations
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryCharge = subtotal >= 3000 || !cart.length ? 0 : 99;
  const discount = subtotal > 5000 ? 500 : 0;
  const totalAmount = subtotal + deliveryCharge - discount;

  // Save address helper
  const handleAddressSubmit = (e) => {
    e.preventDefault();
    if (address.saveAddress) {
      localStorage.setItem("shopora_saved_address", JSON.stringify(address));
    }
    setCurrentStep(3); // Proceed to Order Summary
  };

  // Payment confirmation & place order
  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    const orderPayload = {
      customer: {
        name: address.fullName,
        email: "alex.morgan@email.com",
        phone: address.mobile
      },
      deliveryAddress: {
        fullName: address.fullName,
        mobile: address.mobile,
        address: address.houseAddress,
        city: address.city,
        state: address.state,
        pincode: address.pincode
      },
      items: cart.map((i) => ({
        id: i.id,
        name: i.name,
        brand: i.brand,
        price: i.price,
        quantity: i.quantity,
        size: i.size || "M",
        color: i.color || "Standard",
        image: i.image
      })),
      subtotal,
      deliveryCharge,
      discount,
      total: totalAmount,
      paymentMethod:
        paymentMethod === "cod"
          ? "Cash on Delivery"
          : paymentMethod === "upi"
          ? "UPI"
          : paymentMethod === "debit"
          ? "Debit Card"
          : paymentMethod === "credit"
          ? "Credit Card"
          : "Net Banking",
      paymentStatus: paymentMethod === "cod" ? "Pending COD" : "Paid",
      status: "Order Placed"
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderPayload)
      });
      const data = await res.json();
      const finalOrder = data.order || { id: `SHP-${Date.now().toString().slice(-6)}`, ...orderPayload };
      setConfirmedOrder(finalOrder);
      onOrderComplete(finalOrder);
      setIsProcessing(false);
      setCurrentStep(5); // Proceed to Order Confirmation
    } catch (err) {
      // Local fallback
      const fallbackOrder = { id: `SHP-${Date.now().toString().slice(-6)}`, ...orderPayload, createdAt: new Date().toISOString() };
      setConfirmedOrder(fallbackOrder);
      onOrderComplete(fallbackOrder);
      setIsProcessing(false);
      setCurrentStep(5);
    }
  };

  // Step names
  const steps = [
    { num: 1, title: "Shopping Cart" },
    { num: 2, title: "Delivery Address" },
    { num: 3, title: "Order Summary" },
    { num: 4, title: "Payment" },
    { num: 5, title: "Confirmation" }
  ];

  return (
    <main className="simple-page checkout-step-container">
      {/* 5-Step Stepper Header */}
      <div className="checkout-stepper">
        {steps.map((st, idx) => (
          <React.Fragment key={st.num}>
            <div
              className={`step-item ${currentStep === st.num ? "active" : currentStep > st.num ? "completed" : ""}`}
              onClick={() => {
                // Allow navigating back to completed steps
                if (currentStep > st.num && currentStep !== 5) {
                  setCurrentStep(st.num);
                }
              }}
            >
              <span className="step-number">
                {currentStep > st.num ? "✓" : st.num}
              </span>
              <span>{st.title}</span>
            </div>
            {idx < steps.length - 1 && (
              <div className={`step-line ${currentStep > st.num ? "completed" : ""}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* ──────────────────────────────────────────
          STEP 1: SHOPPING CART
          ────────────────────────────────────────── */}
      {currentStep === 1 && (
        <>
          <div className="page-title">
            <p className="eyebrow dark-eyebrow">STEP 1 OF 5 / REVIEW BAG</p>
            <h1>Shopping Bag</h1>
          </div>
          {!cart.length ? (
            <div className="empty-state">
              <ShoppingBag size={42} strokeWidth={1.5} />
              <h2>Your bag is currently empty.</h2>
              <Link className="primary-button" to="/shop">
                Explore the Edit <ArrowRight size={17} />
              </Link>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map((item) => (
                  <article className="cart-item" key={`${item.id}-${item.size}-${item.color}`}>
                    <img src={item.image} alt={item.name} />
                    <div>
                      <p className="product-brand">{item.brand}</p>
                      <h3>{item.name}</h3>
                      <p className="cart-meta">
                        {item.color} · Size: {item.size || "M"}
                      </p>
                      <div className="quantity">
                        <button
                          onClick={() => updateQty(item, -1)}
                          data-testid={`cart-decrease-${item.id}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item, 1)}
                          data-testid={`cart-increase-${item.id}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    <strong>{money(item.price * item.quantity)}</strong>
                    <button
                      className="remove-button"
                      onClick={() => remove(item)}
                      data-testid={`remove-${item.id}`}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </article>
                ))}
              </div>

              <aside className="summary-card">
                <h2>Bag Summary</h2>
                <div>
                  <span>Subtotal</span>
                  <b>{money(subtotal)}</b>
                </div>
                <div>
                  <span>Delivery</span>
                  <b>{deliveryCharge ? money(deliveryCharge) : "Free"}</b>
                </div>
                {discount > 0 && (
                  <div>
                    <span>Discount</span>
                    <b>- {money(discount)}</b>
                  </div>
                )}
                <hr />
                <div className="total">
                  <span>Total Amount</span>
                  <b>{money(totalAmount)}</b>
                </div>
                <button
                  className="primary-button"
                  onClick={() => setCurrentStep(2)}
                  data-testid="proceed-checkout-button"
                >
                  Proceed to Checkout <ArrowRight size={17} />
                </button>
                <p>Complimentary delivery on all orders over ₹3,000</p>
              </aside>
            </div>
          )}
        </>
      )}

      {/* ──────────────────────────────────────────
          STEP 2: DELIVERY ADDRESS
          ────────────────────────────────────────── */}
      {currentStep === 2 && (
        <>
          <div className="page-title">
            <p className="eyebrow dark-eyebrow">STEP 2 OF 5 / SHIPPING</p>
            <h1>Delivery Address</h1>
          </div>
          <div className="checkout-layout">
            <form className="checkout-card" onSubmit={handleAddressSubmit}>
              <h2>Enter Your Shipping Details</h2>
              <p className="subtitle">Please provide your destination address for seamless delivery.</p>

              <div className="checkout-form">
                <div className="form-two">
                  <div>
                    <label className="field-label">Full Name *</label>
                    <input
                      required
                      placeholder="e.g. Alex Morgan"
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                      data-testid="checkout-name"
                    />
                  </div>
                  <div>
                    <label className="field-label">Mobile Number *</label>
                    <input
                      required
                      placeholder="10-digit Mobile Number"
                      value={address.mobile}
                      onChange={(e) => setAddress({ ...address, mobile: e.target.value })}
                      data-testid="checkout-mobile"
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label">House Number & Street Address *</label>
                  <input
                    required
                    placeholder="House/Flat No., Building Name, Street"
                    value={address.houseAddress}
                    onChange={(e) => setAddress({ ...address, houseAddress: e.target.value })}
                    data-testid="checkout-address"
                  />
                </div>

                <div className="form-two">
                  <div>
                    <label className="field-label">City *</label>
                    <input
                      required
                      placeholder="City"
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="field-label">State *</label>
                    <input
                      required
                      placeholder="State"
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="field-label">PIN Code *</label>
                  <input
                    required
                    placeholder="6-digit PIN Code"
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                  />
                </div>

                <div style={{ marginTop: 10 }}>
                  <label className="remember">
                    <input
                      type="checkbox"
                      checked={address.saveAddress}
                      onChange={(e) => setAddress({ ...address, saveAddress: e.target.checked })}
                    />
                    <span className="checkbox-mark" />
                    Save this delivery address for future orders
                  </label>
                </div>

                <div style={{ display: "flex", gap: 14, marginTop: 20 }}>
                  <button
                    type="button"
                    className="outline-button"
                    onClick={() => setCurrentStep(1)}
                  >
                    <ArrowLeft size={16} /> Back to Bag
                  </button>
                  <button
                    className="primary-button"
                    type="submit"
                    style={{ flex: 1 }}
                  >
                    Continue to Order Summary <ArrowRight size={17} />
                  </button>
                </div>
              </div>
            </form>

            <aside className="summary-card">
              <h2>Order Items ({cart.length})</h2>
              {cart.map((item) => (
                <div className="checkout-item" key={item.id}>
                  <span>{item.name} × {item.quantity}</span>
                  <b>{money(item.price * item.quantity)}</b>
                </div>
              ))}
              <hr />
              <div className="total">
                <span>Total Amount</span>
                <b>{money(totalAmount)}</b>
              </div>
            </aside>
          </div>
        </>
      )}

      {/* ──────────────────────────────────────────
          STEP 3: ORDER SUMMARY
          ────────────────────────────────────────── */}
      {currentStep === 3 && (
        <>
          <div className="page-title">
            <p className="eyebrow dark-eyebrow">STEP 3 OF 5 / REVIEW</p>
            <h1>Order Summary</h1>
          </div>
          <div className="checkout-layout">
            <div className="checkout-card">
              <h2>Review Your Order Before Payment</h2>
              <p className="subtitle">Verify your selected pieces and delivery destination.</p>

              {/* Delivery Address Preview */}
              <div className="saved-address-box">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <strong>Delivering To:</strong>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    style={{ border: 0, background: "none", color: "var(--forest)", fontSize: 11, fontWeight: 700, cursor: "pointer", textDecoration: "underline" }}
                  >
                    Edit Address
                  </button>
                </div>
                <p><b>{address.fullName}</b> ({address.mobile})</p>
                <p>{address.houseAddress}, {address.city}, {address.state} - {address.pincode}</p>
              </div>

              {/* Items List */}
              <h3 style={{ fontSize: 15, margin: "24px 0 12px" }}>Selected Pieces ({cart.length})</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 28 }}>
                {cart.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      padding: "12px 16px",
                      border: "1px solid #e5eae6",
                      borderRadius: 4
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      style={{ width: 50, height: 60, objectFit: "cover", borderRadius: 3 }}
                    />
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: 13, display: "block" }}>{item.name}</strong>
                      <span style={{ fontSize: 11, color: "#77837a" }}>
                        Qty: {item.quantity} · Size: {item.size || "M"} · {item.color}
                      </span>
                    </div>
                    <strong style={{ fontSize: 14, color: "var(--forest)" }}>
                      {money(item.price * item.quantity)}
                    </strong>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 14 }}>
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setCurrentStep(2)}
                >
                  <ArrowLeft size={16} /> Edit Address
                </button>
                <button
                  className="primary-button"
                  style={{ flex: 1 }}
                  onClick={() => setCurrentStep(4)}
                >
                  Proceed to Payment <ArrowRight size={17} />
                </button>
              </div>
            </div>

            <aside className="summary-card">
              <h2>Price Breakdown</h2>
              <div>
                <span>Items Subtotal</span>
                <b>{money(subtotal)}</b>
              </div>
              <div>
                <span>Estimated Delivery</span>
                <b>{deliveryCharge ? money(deliveryCharge) : "Free"}</b>
              </div>
              {discount > 0 && (
                <div>
                  <span>Seasonal Discount</span>
                  <b>- {money(discount)}</b>
                </div>
              )}
              <hr />
              <div className="total">
                <span>Final Payable</span>
                <b>{money(totalAmount)}</b>
              </div>
              <p>Safe & Encrypted 256-Bit SSL Checkout</p>
            </aside>
          </div>
        </>
      )}

      {/* ──────────────────────────────────────────
          STEP 4: PAYMENT PAGE
          ────────────────────────────────────────── */}
      {currentStep === 4 && (
        <>
          <div className="page-title">
            <p className="eyebrow dark-eyebrow">STEP 4 OF 5 / PAYMENT</p>
            <h1>Choose Payment Method</h1>
          </div>
          <div className="checkout-layout">
            <form className="checkout-card" onSubmit={handlePaymentSubmit}>
              <div className="sandbox-badge">
                <ShieldCheck size={16} />
                <span>SECURE TEST GATEWAY ACTIVE · SANDBOX ENVIRONMENT</span>
              </div>

              <h2>Select How You'd Like to Pay</h2>
              <p className="subtitle">All transactions are processed in test sandbox mode. No real card details are stored.</p>

              <div className="payment-tabs">
                {/* 1. Cash on Delivery */}
                <label className={`payment-method-row ${paymentMethod === "cod" ? "selected" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  <div>
                    <strong style={{ display: "block", fontSize: 13 }}>Cash on Delivery (COD)</strong>
                    <span style={{ fontSize: 11, color: "#78857c" }}>Pay in cash upon doorstep delivery</span>
                  </div>
                </label>

                {/* 2. UPI */}
                <label className={`payment-method-row ${paymentMethod === "upi" ? "selected" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                  />
                  <div>
                    <strong style={{ display: "block", fontSize: 13 }}>UPI (Google Pay / PhonePe / Paytm / BHIM)</strong>
                    <span style={{ fontSize: 11, color: "#78857c" }}>Instant zero-fee payment via Virtual Payment Address or QR</span>
                  </div>
                </label>
                {paymentMethod === "upi" && (
                  <div className="payment-method-details">
                    <label className="field-label">Enter UPI ID</label>
                    <div style={{ display: "flex", gap: 10 }}>
                      <input
                        style={{ flex: 1, padding: "10px 14px", border: "1px solid #c9d2cc", fontSize: 13 }}
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        required
                      />
                      <button
                        type="button"
                        className="outline-button"
                        style={{ padding: "8px 16px" }}
                        onClick={() => setShowQrCode(!showQrCode)}
                      >
                        <QrCode size={16} /> {showQrCode ? "Hide QR" : "Show QR Code"}
                      </button>
                    </div>
                    {showQrCode && (
                      <div style={{ marginTop: 16, textAlign: "center", padding: 16, background: "#fff", border: "1px dashed #244b3c" }}>
                        <p style={{ margin: "0 0 10px", fontSize: 12, fontWeight: 700 }}>Scan with any UPI App (Simulated)</p>
                        <img
                          src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=shopora@axis&pn=ShoporaStore&am=100"
                          alt="Test UPI QR Code"
                          style={{ width: 140, height: 140, display: "block", margin: "0 auto" }}
                        />
                        <span style={{ fontSize: 10, color: "#6a766e", marginTop: 8, display: "block" }}>
                          Demo QR Code for Sandbox Testing
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Debit Card */}
                <label className={`payment-method-row ${paymentMethod === "debit" ? "selected" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "debit"}
                    onChange={() => setPaymentMethod("debit")}
                  />
                  <div>
                    <strong style={{ display: "block", fontSize: 13 }}>Debit Card (Visa / Mastercard / RuPay)</strong>
                    <span style={{ fontSize: 11, color: "#78857c" }}>Direct bank account deduction with secure 3D verification</span>
                  </div>
                </label>
                {paymentMethod === "debit" && (
                  <div className="payment-method-details">
                    <p style={{ fontSize: 11, color: "var(--forest)", marginBottom: 12 }}>
                      ℹ️ Test Mode: Dummy card numbers accepted. Details are validated in memory and never stored in database.
                    </p>
                    <div className="checkout-form">
                      <div>
                        <label className="field-label">Card Number</label>
                        <input
                          placeholder="4532 •••• •••• 8821"
                          value={cardData.cardNumber}
                          onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-two">
                        <div>
                          <label className="field-label">Expiry Date</label>
                          <input
                            placeholder="MM/YY"
                            value={cardData.expiry}
                            onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label className="field-label">CVV</label>
                          <input
                            placeholder="•••"
                            maxLength={4}
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Credit Card */}
                <label className={`payment-method-row ${paymentMethod === "credit" ? "selected" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "credit"}
                    onChange={() => setPaymentMethod("credit")}
                  />
                  <div>
                    <strong style={{ display: "block", fontSize: 13 }}>Credit Card (Visa / Mastercard / Amex)</strong>
                    <span style={{ fontSize: 11, color: "#78857c" }}>Secure sandbox payment with instant confirmation</span>
                  </div>
                </label>
                {paymentMethod === "credit" && (
                  <div className="payment-method-details">
                    <p style={{ fontSize: 11, color: "var(--forest)", marginBottom: 12 }}>
                      ℹ️ Test Mode: Online gateway sandbox. Do not enter real credit card numbers.
                    </p>
                    <div className="checkout-form">
                      <div>
                        <label className="field-label">Card Number</label>
                        <input
                          placeholder="4111 •••• •••• 1111"
                          value={cardData.cardNumber}
                          onChange={(e) => setCardData({ ...cardData, cardNumber: e.target.value })}
                          required
                        />
                      </div>
                      <div className="form-two">
                        <div>
                          <label className="field-label">Expiry Date</label>
                          <input
                            placeholder="MM/YY"
                            value={cardData.expiry}
                            onChange={(e) => setCardData({ ...cardData, expiry: e.target.value })}
                            required
                          />
                        </div>
                        <div>
                          <label className="field-label">CVV</label>
                          <input
                            placeholder="•••"
                            maxLength={4}
                            value={cardData.cvv}
                            onChange={(e) => setCardData({ ...cardData, cvv: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. Net Banking */}
                <label className={`payment-method-row ${paymentMethod === "netbanking" ? "selected" : ""}`}>
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "netbanking"}
                    onChange={() => setPaymentMethod("netbanking")}
                  />
                  <div>
                    <strong style={{ display: "block", fontSize: 13 }}>Net Banking</strong>
                    <span style={{ fontSize: 11, color: "#78857c" }}>All major Indian banks supported</span>
                  </div>
                </label>
                {paymentMethod === "netbanking" && (
                  <div className="payment-method-details">
                    <label className="field-label">Select Your Bank</label>
                    <select
                      value={netBank}
                      onChange={(e) => setNetBank(e.target.value)}
                      style={{ width: "100%", height: 44, padding: "0 12px", border: "1px solid #c9d2cc", fontSize: 13 }}
                    >
                      <option value="HDFC">HDFC Bank</option>
                      <option value="ICICI">ICICI Bank</option>
                      <option value="SBI">State Bank of India</option>
                      <option value="Axis">Axis Bank</option>
                      <option value="Kotak">Kotak Mahindra Bank</option>
                    </select>
                  </div>
                )}
              </div>

              <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setCurrentStep(3)}
                >
                  <ArrowLeft size={16} /> Back to Summary
                </button>
                <button
                  className="primary-button"
                  type="submit"
                  disabled={isProcessing}
                  style={{ flex: 1 }}
                  data-testid="place-order-button"
                >
                  {isProcessing ? "Processing Secure Payment..." : `Pay ${money(totalAmount)} & Confirm Order`} <ArrowUpRight size={17} />
                </button>
              </div>
            </form>

            <aside className="summary-card">
              <h2>Amount to Pay</h2>
              <div>
                <span>Items Total</span>
                <b>{money(subtotal)}</b>
              </div>
              <div>
                <span>Delivery</span>
                <b>{deliveryCharge ? money(deliveryCharge) : "Free"}</b>
              </div>
              {discount > 0 && (
                <div>
                  <span>Discount Applied</span>
                  <b>- {money(discount)}</b>
                </div>
              )}
              <hr />
              <div className="total">
                <span>Final Total</span>
                <b>{money(totalAmount)}</b>
              </div>
            </aside>
          </div>
        </>
      )}

      {/* ──────────────────────────────────────────
          STEP 5: ORDER CONFIRMATION
          ────────────────────────────────────────── */}
      {currentStep === 5 && confirmedOrder && (
        <section className="checkout-card" style={{ maxWidth: 880, margin: "0 auto", textAlign: "center", padding: "50px 30px" }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: "50%",
              background: "var(--sage)",
              color: "var(--forest)",
              display: "grid",
              placeItems: "center",
              margin: "0 auto 24px"
            }}
          >
            <Check size={36} />
          </div>

          <p className="eyebrow dark-eyebrow" style={{ color: "var(--forest)" }}>
            ORDER CONFIRMED · THANK YOU
          </p>
          <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", margin: "0 0 16px", letterSpacing: "-0.06em", color: "var(--charcoal)" }}>
            Your Order is Placed!
          </h1>
          <p style={{ maxWidth: 520, margin: "0 auto 32px", color: "#6e7a71", fontSize: 14, lineHeight: 1.6 }}>
            We've received your order and our boutique stylists are preparing it for dispatch. Your unique order ID is:
          </p>

          <div
            style={{
              display: "inline-block",
              background: "#f4f7f5",
              border: "1px dashed var(--forest)",
              padding: "12px 28px",
              borderRadius: 4,
              font: "700 18px 'DM Mono', monospace",
              color: "var(--forest)",
              marginBottom: 36
            }}
          >
            {confirmedOrder.id}
          </div>

          <div style={{ textAlign: "left", background: "#fafbfa", border: "1px solid #e1e6e2", borderRadius: 4, padding: 24, marginBottom: 36 }}>
            <h3 style={{ fontSize: 16, margin: "0 0 16px", color: "var(--forest)" }}>Order Details</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, fontSize: 13, marginBottom: 20 }}>
              <div>
                <span style={{ color: "#7d8b82", display: "block", fontSize: 11 }}>Delivery Destination:</span>
                <strong>{confirmedOrder.deliveryAddress?.fullName}</strong>
                <p style={{ margin: "2px 0", color: "#555" }}>
                  {confirmedOrder.deliveryAddress?.address}, {confirmedOrder.deliveryAddress?.city} - {confirmedOrder.deliveryAddress?.pincode}
                </p>
              </div>
              <div>
                <span style={{ color: "#7d8b82", display: "block", fontSize: 11 }}>Payment Method:</span>
                <strong>{confirmedOrder.paymentMethod}</strong>
                <p style={{ margin: "2px 0", color: "var(--forest)" }}>
                  Status: {confirmedOrder.paymentStatus}
                </p>
              </div>
              <div>
                <span style={{ color: "#7d8b82", display: "block", fontSize: 11 }}>Total Amount Paid:</span>
                <strong style={{ fontSize: 16, color: "var(--forest)" }}>{money(confirmedOrder.total)}</strong>
              </div>
            </div>

            <h4 style={{ fontSize: 13, margin: "16px 0 10px" }}>Ordered Items ({confirmedOrder.items?.length}):</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {confirmedOrder.items?.map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 12, borderTop: "1px solid #eee", paddingTop: 10 }}>
                  <img src={item.image} alt={item.name} style={{ width: 40, height: 48, objectFit: "cover", borderRadius: 2 }} />
                  <span style={{ flex: 1 }}>{item.name} (Qty: {item.quantity})</span>
                  <b>{money(item.price * item.quantity)}</b>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap" }}>
            <Link className="primary-button" to="/orders" style={{ minWidth: 200 }}>
              Track in My Orders <ArrowRight size={17} />
            </Link>
            <Link className="outline-button" to="/shop" style={{ minWidth: 200 }}>
              Continue Shopping
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 8. WishlistPage Component
// ─────────────────────────────────────────────────────────────
function WishlistPage({ wishlist, onCart, onWish }) {
  return (
    <main className="simple-page">
      <div className="page-title">
        <p className="eyebrow dark-eyebrow">YOUR EDIT / SAVED PIECES</p>
        <h1>Wishlist</h1>
      </div>
      {!wishlist.length ? (
        <div className="empty-state">
          <Heart size={36} />
          <h2>Save the pieces you love.</h2>
          <Link className="primary-button" to="/shop">
            Explore the edit <ArrowRight size={17} />
          </Link>
        </div>
      ) : (
        <ProductGrid
          items={wishlist}
          onCart={onCart}
          onWish={onWish}
          wishlist={wishlist}
          title="Saved for later"
        />
      )}
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 9. MyOrdersPage Component
// ─────────────────────────────────────────────────────────────
function MyOrdersPage({ orders }) {
  const getStatusClass = (status) => {
    switch (status) {
      case "Order Placed": return "status-order-placed";
      case "Processing": return "status-processing";
      case "Shipped": return "status-shipped";
      case "Out for Delivery": return "status-out-for-delivery";
      case "Delivered": return "status-delivered";
      case "Cancelled": return "status-cancelled";
      default: return "status-order-placed";
    }
  };

  const timelineSteps = [
    "Order Placed",
    "Processing",
    "Shipped",
    "Out for Delivery",
    "Delivered"
  ];

  return (
    <main className="simple-page">
      <div className="page-title">
        <p className="eyebrow dark-eyebrow">ACCOUNT / ORDERS</p>
        <h1>My Orders</h1>
      </div>

      {!orders.length ? (
        <div className="empty-state">
          <Package size={38} strokeWidth={1.5} />
          <h2>No orders placed yet.</h2>
          <p>Your shopping journey begins with your first curated piece.</p>
          <Link className="primary-button" to="/shop">
            Explore the Edit <ArrowRight size={17} />
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((ord) => {
            const currentStepIdx = timelineSteps.indexOf(ord.status);
            const isCancelled = ord.status === "Cancelled";

            return (
              <article className="order-box" key={ord.id}>
                {/* Header */}
                <div className="order-box-header">
                  <div>
                    <span className="order-id-badge">ORDER / {ord.id}</span>
                    <span className="order-date-text" style={{ marginLeft: 16 }}>
                      Placed on: {new Date(ord.createdAt || Date.now()).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric"
                      })}
                    </span>
                  </div>
                  <span className={`order-status-pill ${getStatusClass(ord.status)}`}>
                    ● {ord.status}
                  </span>
                </div>

                {/* Visual Order Progress Tracker */}
                {!isCancelled && (
                  <div className="order-timeline">
                    {timelineSteps.map((step, idx) => {
                      const isCompleted = currentStepIdx >= idx;
                      const isCurrent = currentStepIdx === idx;

                      return (
                        <React.Fragment key={step}>
                          <div
                            className={`timeline-step ${
                              isCurrent ? "current" : isCompleted ? "completed" : ""
                            }`}
                          >
                            <span className="timeline-dot" />
                            <span>{step}</span>
                          </div>
                          {idx < timelineSteps.length - 1 && (
                            <div
                              className={`timeline-connector ${
                                currentStepIdx > idx ? "completed" : ""
                              }`}
                            />
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                )}

                {/* Items */}
                <div className="order-box-items">
                  {(ord.items || []).map((item, i) => (
                    <div className="order-item-row" key={i}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className="order-item-thumb"
                      />
                      <div className="order-item-details">
                        <p className="product-brand">{item.brand || "SHOPORA"}</p>
                        <h4>{item.name}</h4>
                        <p>
                          Qty: {item.quantity} · Size: {item.size || "M"} · {item.color || "Standard"}
                        </p>
                      </div>
                      <strong style={{ fontSize: 14 }}>
                        {money(item.price * item.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="order-box-footer">
                  <div>
                    <span style={{ fontSize: 11, color: "#78857c" }}>
                      Payment: <b>{ord.paymentMethod}</b> ({ord.paymentStatus})
                    </span>
                    {ord.deliveryAddress?.city && (
                      <span style={{ fontSize: 11, color: "#78857c", marginLeft: 16 }}>
                        Delivering to: {ord.deliveryAddress.city}
                      </span>
                    )}
                  </div>
                  <div>
                    <span style={{ fontSize: 12, marginRight: 8, color: "#666" }}>Total:</span>
                    <strong style={{ fontSize: 16, color: "var(--forest)" }}>
                      {money(ord.total)}
                    </strong>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 10. AdminPage Component (PRODUCT & ORDER MANAGEMENT)
// ─────────────────────────────────────────────────────────────
function AdminPage({ products, orders, onAddProduct, onUpdateProduct, onDeleteProduct, onUpdateOrderStatus }) {
  const [activeTab, setActiveTab] = useState("products"); // 'products' or 'orders'
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // New product form state
  const [productForm, setProductForm] = useState({
    name: "",
    brand: "SHOPORA EDIT",
    category: "Women",
    price: "",
    original: "",
    color: "Sand",
    sizes: "S, M, L, XL",
    stock: "20",
    description: "",
    image: ""
  });
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState("");

  // Handle direct file upload from computer
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      const base64 = evt.target.result;
      setImagePreview(base64);
      setUploadingImage(true);

      try {
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ filename: file.name, data: base64 })
        });
        const data = await res.json();
        if (data.url) {
          const apiBase = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
          const resolved = data.url.startsWith("/") && apiBase ? `${apiBase}${data.url}` : data.url;
          setProductForm((prev) => ({ ...prev, image: resolved }));
        } else {
          setProductForm((prev) => ({ ...prev, image: base64 }));
        }
      } catch (err) {
        // Fallback to storing base64 directly
        setProductForm((prev) => ({ ...prev, image: base64 }));
      } finally {
        setUploadingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      alert("Please provide product name and price.");
      return;
    }

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      original: productForm.original ? Number(productForm.original) : Math.round(Number(productForm.price) * 1.5),
      stock: Number(productForm.stock || 20),
      sizes: productForm.sizes.split(",").map((s) => s.trim()).filter(Boolean),
      image: productForm.image || "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=compress&cs=tinysrgb&w=900"
    };

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, payload);
      setEditingProduct(null);
    } else {
      onAddProduct(payload);
    }

    setShowAddModal(false);
    setImagePreview("");
    setProductForm({
      name: "",
      brand: "SHOPORA EDIT",
      category: "Women",
      price: "",
      original: "",
      color: "Sand",
      sizes: "S, M, L, XL",
      stock: "20",
      description: "",
      image: ""
    });
  };

  const openEditModal = (p) => {
    setEditingProduct(p);
    setProductForm({
      name: p.name,
      brand: p.brand,
      category: p.category,
      price: p.price,
      original: p.original,
      color: p.color || "Standard",
      sizes: Array.isArray(p.sizes) ? p.sizes.join(", ") : "S, M, L, XL",
      stock: p.stock || 20,
      description: p.description || "",
      image: p.image
    });
    setImagePreview(p.image);
    setShowAddModal(true);
  };

  return (
    <main className="simple-page admin-shell">
      <div className="admin-header">
        <div>
          <p className="eyebrow dark-eyebrow">ADMINISTRATOR SUITE</p>
          <h1>Store Management</h1>
        </div>
        {activeTab === "products" && (
          <button
            className="primary-button"
            onClick={() => {
              setEditingProduct(null);
              setImagePreview("");
              setProductForm({
                name: "",
                brand: "SHOPORA EDIT",
                category: "Women",
                price: "",
                original: "",
                color: "Sand",
                sizes: "S, M, L, XL",
                stock: "20",
                description: "",
                image: ""
              });
              setShowAddModal(true);
            }}
          >
            <Plus size={16} /> Add New Product
          </button>
        )}
      </div>

      <div className="admin-tabs">
        <button
          className={`admin-tab ${activeTab === "products" ? "active" : ""}`}
          onClick={() => setActiveTab("products")}
        >
          Product Catalog ({products.length})
        </button>
        <button
          className={`admin-tab ${activeTab === "orders" ? "active" : ""}`}
          onClick={() => setActiveTab("orders")}
        >
          Customer Orders ({orders.length})
        </button>
      </div>

      {/* ─── TAB 1: PRODUCT MANAGEMENT ─── */}
      {activeTab === "products" && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id}>
                  <td>
                    <img src={p.image} alt={p.name} className="admin-thumb" />
                  </td>
                  <td>
                    <strong>{p.name}</strong>
                  </td>
                  <td>{p.brand}</td>
                  <td>
                    <span style={{ padding: "3px 8px", background: "#f0f4f1", borderRadius: 3, font: "600 11px 'DM Mono', monospace" }}>
                      {p.category}
                    </span>
                  </td>
                  <td>
                    <b>{money(p.price)}</b>
                  </td>
                  <td>{p.stock ?? 25} pcs</td>
                  <td>★ {p.rating || 4.8}</td>
                  <td>
                    <div className="admin-actions">
                      <button
                        className="admin-btn"
                        onClick={() => openEditModal(p)}
                        title="Edit product"
                      >
                        <Edit2 size={13} /> Edit
                      </button>
                      <button
                        className="admin-btn danger"
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${p.name}"?`)) {
                            onDeleteProduct(p.id);
                          }
                        }}
                        title="Delete product"
                      >
                        <Trash2 size={13} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ─── TAB 2: ORDER MANAGEMENT ─── */}
      {activeTab === "orders" && (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Order Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td>
                    <strong style={{ font: "700 12px 'DM Mono', monospace", color: "var(--forest)" }}>
                      {ord.id}
                    </strong>
                  </td>
                  <td>
                    <div>
                      <b>{ord.deliveryAddress?.fullName || ord.customer?.name}</b>
                      <p style={{ margin: "2px 0", fontSize: 11, color: "#777" }}>
                        {ord.deliveryAddress?.mobile || ord.customer?.phone}
                      </p>
                    </div>
                  </td>
                  <td>
                    {new Date(ord.createdAt || Date.now()).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short"
                    })}
                  </td>
                  <td>{ord.items?.length || 1} items</td>
                  <td>
                    <b>{money(ord.total)}</b>
                  </td>
                  <td>
                    <span style={{ fontSize: 11 }}>{ord.paymentMethod}</span>
                    <span style={{ display: "block", fontSize: 10, color: "var(--forest)" }}>
                      {ord.paymentStatus}
                    </span>
                  </td>
                  <td>
                    <select
                      value={ord.status}
                      onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value)}
                      style={{
                        padding: "6px 10px",
                        border: "1px solid #c9d2cc",
                        borderRadius: 3,
                        fontSize: 12,
                        background: "#fff",
                        fontWeight: 600,
                        color: "var(--forest)"
                      }}
                    >
                      <option value="Order Placed">Order Placed</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ─── MODAL: ADD / EDIT PRODUCT ─── */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{editingProduct ? "Edit Product Details" : "Add New Product to Store"}</h3>
              <button
                style={{ border: 0, background: "none", cursor: "pointer" }}
                onClick={() => setShowAddModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="checkout-form">
              {/* Image Upload Area */}
              <div>
                <label className="field-label">Product Photo (Upload Directly From Your Computer)</label>
                <div
                  className="upload-dropzone"
                  onClick={() => document.getElementById("file-upload-input").click()}
                >
                  <Upload size={28} style={{ color: "var(--forest)", marginBottom: 8 }} />
                  <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 600 }}>
                    Click to select an image from your computer
                  </p>
                  <span style={{ fontSize: 11, color: "#8a968e" }}>
                    Supports JPG, PNG, WEBP. Photo will be saved to store database.
                  </span>
                  <input
                    id="file-upload-input"
                    type="file"
                    accept="image/*"
                    style={{ display: "none" }}
                    onChange={handleFileUpload}
                  />
                </div>

                {uploadingImage && (
                  <p style={{ fontSize: 11, color: "var(--forest)", textAlign: "center" }}>
                    Uploading & saving image...
                  </p>
                )}

                {imagePreview && (
                  <div style={{ textAlign: "center" }}>
                    <img
                      src={imagePreview}
                      alt="Product preview"
                      className="preview-thumbnail"
                    />
                    <span style={{ fontSize: 10, color: "#666" }}>Preview</span>
                  </div>
                )}
              </div>

              {/* Or enter Image URL */}
              <div>
                <label className="field-label">Or Image URL</label>
                <input
                  placeholder="https://images.unsplash.com/..."
                  value={productForm.image}
                  onChange={(e) => {
                    setProductForm({ ...productForm, image: e.target.value });
                    setImagePreview(e.target.value);
                  }}
                />
              </div>

              <div className="form-two">
                <div>
                  <label className="field-label">Product Name *</label>
                  <input
                    required
                    placeholder="e.g. Silk Drape Maxi Dress"
                    value={productForm.name}
                    onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">Brand Name</label>
                  <input
                    placeholder="e.g. AUREL, NOMA, MUSE"
                    value={productForm.brand}
                    onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-two">
                <div>
                  <label className="field-label">Category *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                    style={{ width: "100%", height: 49, padding: "0 14px", border: "1px solid #d9dfda", fontSize: 13 }}
                  >
                    <option value="Women">Women's Fashion</option>
                    <option value="Men">Men's Fashion</option>
                    <option value="Footwear">Footwear</option>
                    <option value="Kids">Kids' Collection</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>
                <div>
                  <label className="field-label">Color</label>
                  <input
                    placeholder="e.g. Olive, Forest, Navy"
                    value={productForm.color}
                    onChange={(e) => setProductForm({ ...productForm, color: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-two">
                <div>
                  <label className="field-label">Selling Price (₹) *</label>
                  <input
                    required
                    type="number"
                    placeholder="2499"
                    value={productForm.price}
                    onChange={(e) => setProductForm({ ...productForm, price: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">Original Price (₹)</label>
                  <input
                    type="number"
                    placeholder="3999"
                    value={productForm.original}
                    onChange={(e) => setProductForm({ ...productForm, original: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-two">
                <div>
                  <label className="field-label">Available Sizes (comma-separated)</label>
                  <input
                    placeholder="S, M, L, XL"
                    value={productForm.sizes}
                    onChange={(e) => setProductForm({ ...productForm, sizes: e.target.value })}
                  />
                </div>
                <div>
                  <label className="field-label">Stock Quantity</label>
                  <input
                    type="number"
                    placeholder="25"
                    value={productForm.stock}
                    onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="field-label">Product Description</label>
                <textarea
                  rows={3}
                  placeholder="Describe material, cut, silhouette and styling details..."
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  style={{ width: "100%", padding: "10px 14px", border: "1px solid #d9dfda", fontSize: 13, outline: 0 }}
                />
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button
                  type="button"
                  className="outline-button"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="primary-button"
                  style={{ flex: 1 }}
                >
                  {editingProduct ? "Save Changes" : "Save & Publish Product"} <Check size={16} />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 11. ProfilePage Component (EXACT PROFILE DESIGN + NEW LINKS)
// ─────────────────────────────────────────────────────────────
function ProfilePage() {
  const activeUser = getActiveSessionUser();
  const displayName = activeUser?.name || "Alex Morgan";
  const displayEmail = activeUser?.email || "alex.morgan@email.com";
  const displayPhone = activeUser?.phone || "+91 98765 43210";
  const initial = displayName.trim().charAt(0).toUpperCase() || "A";

  return (
    <main className="simple-page">
      <div className="page-title">
        <p className="eyebrow dark-eyebrow">ACCOUNT / 01</p>
        <h1>My profile</h1>
      </div>
      <div className="profile-card">
        <div className="avatar">{initial}</div>
        <div>
          <p className="product-brand">SHOPORA MEMBER</p>
          <h2>{displayName}</h2>
          <p>{displayEmail}</p>
          <p>{displayPhone}</p>
        </div>
        <button className="outline-button" data-testid="edit-profile-button">
          Edit profile <ArrowUpRight size={16} />
        </button>
      </div>
      <div className="profile-links">
        <Link to="/orders" data-testid="profile-orders-link">
          My orders <ArrowRight size={17} />
        </Link>
        <Link to="/admin">
          Admin product & order management <ArrowRight size={17} />
        </Link>
        <Link to="/shop">
          Delivery addresses <ArrowRight size={17} />
        </Link>
        <Link to="/" onClick={clearAuthSession} data-testid="profile-logout-link">
          Log out <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 12. PlaceholderPage Component (for supporting auth pages)
// ─────────────────────────────────────────────────────────────
function PlaceholderPage({ type }) {
  const navigate = useNavigate();
  return (
    <main className="placeholder-page" data-testid={`${type}-page`}>
      <BrandMark />
      <p className="eyebrow">SHOPORA / NEXT STEP</p>
      <h1>{type === "create-account" ? "Make it yours." : "Reset your access."}</h1>
      <p>This supporting flow is ready to connect to your account service.</p>
      <button
        className="primary-button"
        onClick={() => navigate("/")}
        data-testid="return-to-login-button"
      >
        Return to sign in <ArrowUpRight size={18} />
      </button>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 13. StoreApp Container (STATE & API SYNCHRONIZATION)
// ─────────────────────────────────────────────────────────────
function StoreApp() {
  const navigate = useNavigate();

  // Products state (persisted in localStorage + synced with backend API)
  const [products, setProducts] = useState(() => {
    const local = localStorage.getItem("shopora_products_catalog");
    if (local) {
      try {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.length) return parsed;
      } catch (e) {}
    }
    return initialDefaultProducts;
  });

  // Orders state
  const [orders, setOrders] = useState(() => {
    const local = localStorage.getItem("shopora_customer_orders");
    if (local) {
      try {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return initialDefaultOrders;
  });

  // Cart state
  const [cart, setCart] = useState(() => {
    const local = localStorage.getItem("shopora_cart");
    if (local) {
      try {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return [];
  });

  // Wishlist state
  const [wishlist, setWishlist] = useState(() => {
    const local = localStorage.getItem("shopora_wishlist");
    if (local) {
      try {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) return parsed;
      } catch (e) {}
    }
    return [];
  });

  const [toast, setToast] = useState("");
  const [search, setSearch] = useState("");

  // Persist cart
  useEffect(() => {
    localStorage.setItem("shopora_cart", JSON.stringify(cart));
  }, [cart]);

  // Persist wishlist
  useEffect(() => {
    localStorage.setItem("shopora_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // Persist products
  useEffect(() => {
    localStorage.setItem("shopora_products_catalog", JSON.stringify(products));
  }, [products]);

  // Persist orders
  useEffect(() => {
    localStorage.setItem("shopora_customer_orders", JSON.stringify(orders));
  }, [orders]);

  // Sync products with backend on mount
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data.items && Array.isArray(data.items) && data.items.length) {
          setProducts(data.items);
        }
      })
      .catch(() => {
        // Fallback silently to existing local storage
      });

    fetch("/api/orders")
      .then((res) => res.json())
      .then((data) => {
        if (data.items && Array.isArray(data.items) && data.items.length) {
          setOrders(data.items);
        }
      })
      .catch(() => {});
  }, []);

  // Cart actions
  const addCart = (product, quantity = 1, size = product.sizes ? product.sizes[0] : "M", color = product.color || "Standard", buyNow = false) => {
    setCart((current) => {
      const found = current.find(
        (i) => i.id === product.id && i.size === size && i.color === color
      );
      if (found) {
        return current.map((i) =>
          i === found ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...current, { ...product, quantity, size, color }];
    });

    setToast(`${product.name} added to bag`);
    setTimeout(() => setToast(""), 2200);

    if (buyNow) {
      navigate("/checkout");
    }
  };

  const updateQty = (item, delta) => {
    setCart((current) =>
      current
        .map((i) =>
          i.id === item.id && i.size === item.size && i.color === item.color
            ? { ...i, quantity: Math.max(1, i.quantity + delta) }
            : i
        )
    );
  };

  const remove = (item) => {
    setCart((current) =>
      current.filter(
        (i) => !(i.id === item.id && i.size === item.size && i.color === item.color)
      )
    );
  };

  const wish = (product) => {
    setWishlist((current) =>
      current.some((i) => i.id === product.id)
        ? current.filter((i) => i.id !== product.id)
        : [...current, product]
    );
  };

  const handleOrderComplete = (newOrder) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
  };

  // Admin handlers
  const handleAddProduct = async (newProd) => {
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newProd)
      });
      const data = await res.json();
      const saved = data.item || { ...newProd, id: `prod-${Date.now()}` };
      setProducts((prev) => [saved, ...prev]);
      setToast(`"${newProd.name}" added to catalog`);
      setTimeout(() => setToast(""), 2500);
    } catch (e) {
      const fallback = { ...newProd, id: `prod-${Date.now()}` };
      setProducts((prev) => [fallback, ...prev]);
      setToast(`"${newProd.name}" added to catalog`);
      setTimeout(() => setToast(""), 2500);
    }
  };

  const handleUpdateProduct = async (productId, updates) => {
    try {
      await fetch(`/api/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates)
      });
    } catch (e) {}

    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, ...updates } : p))
    );
    setToast("Product details updated");
    setTimeout(() => setToast(""), 2000);
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await fetch(`/api/products/${productId}`, { method: "DELETE" });
    } catch (e) {}

    setProducts((prev) => prev.filter((p) => p.id !== productId));
    setToast("Product removed from catalog");
    setTimeout(() => setToast(""), 2000);
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await fetch(`/api/orders/${orderId}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus })
      });
    } catch (e) {}

    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
    setToast(`Order ${orderId} updated to ${newStatus}`);
    setTimeout(() => setToast(""), 2000);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <StoreNav
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onSearch={setSearch}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            className="toast"
            data-testid="cart-toast"
          >
            <Check size={16} /> {toast}
          </motion.div>
        )}
      </AnimatePresence>

      <Routes>
        <Route
          path="/shop"
          element={
            <HomePage
              products={products}
              onCart={addCart}
              onWish={wish}
              wishlist={wishlist}
              search={search}
            />
          }
        />
        <Route
          path="/category/:category"
          element={
            <ListingPage
              products={products}
              onCart={addCart}
              onWish={wish}
              wishlist={wishlist}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductPage
              products={products}
              onCart={addCart}
              onWish={wish}
              wishlist={wishlist}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CheckoutPage
              cart={cart}
              updateQty={updateQty}
              remove={remove}
              onOrderComplete={handleOrderComplete}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              cart={cart}
              updateQty={updateQty}
              remove={remove}
              onOrderComplete={handleOrderComplete}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              wishlist={wishlist}
              onCart={addCart}
              onWish={wish}
            />
          }
        />
        <Route
          path="/orders"
          element={<MyOrdersPage orders={orders} />}
        />
        <Route
          path="/admin"
          element={
            <AdminPage
              products={products}
              orders={orders}
              onAddProduct={handleAddProduct}
              onUpdateProduct={handleUpdateProduct}
              onDeleteProduct={handleDeleteProduct}
              onUpdateOrderStatus={handleUpdateOrderStatus}
            />
          }
        />
        <Route path="/profile" element={<ProfilePage />} />
        <Route
          path="*"
          element={
            <HomePage
              products={products}
              onCart={addCart}
              onWish={wish}
              wishlist={wishlist}
              search={search}
            />
          }
        />
      </Routes>

      <ShoppingAssistant onCart={addCart} />
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// 14. Root App Routing
// ─────────────────────────────────────────────────────────────
function AppRoutes() {
  const location = useLocation();
  const store =
    location.pathname.startsWith("/shop") ||
    location.pathname.startsWith("/category") ||
    location.pathname.startsWith("/product") ||
    [
      "/cart",
      "/wishlist",
      "/checkout",
      "/profile",
      "/orders",
      "/admin",
      "/order-success"
    ].includes(location.pathname);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={store ? "store-app" : location.pathname}
        className="route-frame"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
      >
        {store ? (
          <StoreApp />
        ) : (
          <Routes location={location}>
            <Route path="/" element={<LoginPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            <Route path="/verify-otp" element={<VerifyOtpPage />} />
            <Route path="/reset-password" element={<ResetPasswordPage />} />
            <Route path="/create-account" element={<CreateAccountPage />} />
            <Route path="/google-sign-in" element={<PlaceholderPage type="google-sign-in" />} />
            <Route path="*" element={<LoginPage />} />
          </Routes>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
