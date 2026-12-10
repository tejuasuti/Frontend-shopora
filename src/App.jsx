import React, { useEffect, useRef, useState } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation, useNavigate, useParams } from "react-router-dom";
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
  Upload,
  Edit2,
  Package,
  LayoutDashboard,
  Tags,
  Users,
  Wallet,
  LogOut,
  CreditCard,
  Truck,
  Clock3
} from "lucide-react";
import {
  CreateAccountPage,
  ForgotPasswordPage,
  ResetPasswordPage,
  VerifyOtpPage
} from "./pages/AuthRecovery/ForgotPasswordFlow";
import ShoppingAssistant from "./components/ShoppingAssistant/ShoppingAssistant";
import { openRazorpay } from "./razorpay";
import "./App.css";
import "./storefront-home.css";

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

const categoryTitles = {
  Men: "Men's Fashion", Women: "Women's Fashion", Kids: "Kids' Collection",
  Footwear: "Footwear", Accessories: "Accessories"
};

function categoryNames(products) {
  return [...new Set(products.map(product => product.category).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));
}

const categoryLabel = category => Object.hasOwn(categoryTitles, category) ? categoryTitles[category] : category;
const categoryPath = category => `/category/${encodeURIComponent(category)}`;

async function api(path, options) {
  const response = await fetch(path, options);
  const data = response.status === 204 ? null : await response.json();
  if (!response.ok) throw new Error(data?.error || "Request failed. Please try again.");
  return data;
}

const awaitingRazorpay = order => order.paymentMethod === "Razorpay" && order.paymentStatus === "Awaiting payment";

async function payRazorpay(orderId, user) {
  const path = `/api/payments/razorpay/${encodeURIComponent(orderId)}`;
  const checkout = await api(`${path}/resume`, { method: "POST" });
  if (!checkout.gatewayOrderId) return checkout.order;
  const proof = await openRazorpay(checkout, user);
  const { order } = await api(`${path}/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(proof)
  });
  return order;
}

async function signOut(onSignIn, navigate, destination) {
  try {
    await api("/api/auth/logout", { method: "POST" });
    onSignIn(null);
    navigate(destination, { replace: true });
  } catch (error) {
    window.alert(error.message);
  }
}

function LoginPage({ admin = false, onSignIn }) {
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || !password) {
      setError("Enter a valid email address and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const { data } = await axios.post(admin ? "/api/auth/admin/login" : "/api/auth/login", {
        email: normalizedEmail,
        password,
        rememberMe: remember
      });
      onSignIn(data.user);
      navigate(admin ? "/admin" : "/shop", { replace: true });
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
            <p className="eyebrow dark-eyebrow">{admin ? "ADMIN ACCESS" : "CUSTOMER ACCESS"}</p>
            <h2>
              {admin ? "Admin sign in" : "Customer sign in"}
            </h2>

          </div>
          <form onSubmit={submit} noValidate data-testid="login-form">
            <label className="field-label" htmlFor="email">
              Email address
            </label>
            <div className="input-wrap">
              <Mail size={17} />
              <input
                id="email"
                data-testid="email-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                type="email"
                autoComplete="username"
              />
            </div>
            <label className="field-label" htmlFor="password">
              Password
            </label>
            <div className="input-wrap">
              <LockKeyhole size={17} />
              <input
                id="password"
                autoComplete="current-password"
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
          {admin ? <p className="register-prompt"><Link to="/login">Customer sign in</Link></p> : (
            <p className="register-prompt">
              <Link to="/create-account">Create account</Link> · <Link to="/admin/login">Admin sign in</Link>
            </p>
          )}
        </div>
      </section>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 2. Store Navigation Component
// ─────────────────────────────────────────────────────────────
function StoreNav({ cartCount, wishlistCount, onSearch, activeUser, onLogout, categories }) {
  const [menu, setMenu] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();


  const navLinks = (
    <>
      <Link to="/shop" data-testid="nav-home">Home</Link>
      {categories.slice(0, 5).map(category => (
        <Link key={category} to={categoryPath(category)}>{categoryLabel(category)}</Link>
      ))}
      <Link to="/catalog">All products</Link>
    </>
  );

  return (
    <header className="store-nav">
      <Logo />
      <nav className="desktop-nav">{navLinks}</nav>
      <div className="search-box">
        <Search size={16} />
        <input
          aria-label="Search products"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onSearch(e.target.value);
            if (e.target.value.trim()) navigate("/catalog", { replace: true });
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
            title="Account"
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
                  <button
                    onClick={onLogout}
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
  const soldOut = product.stock === 0;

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
          {product.reviews > 0 && product.rating > 0 && (
            <span><Star size={11} fill="currentColor" /> {product.rating}</span>
          )}
        </div>
        <button
          className="small-cart"
          onClick={() => onCart(product)}
          disabled={soldOut}
          data-testid={`add-cart-${product.id}`}
        >
          {soldOut ? "Out of stock" : <>Add to cart <Plus size={13} /></>}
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
const homeCategories = ["Women", "Men", "Footwear", "Accessories", "Kids"];
const categoryPhotography = { Men: images.black };

function HomePage({ products, onCart, onWish, wishlist, search }) {
  const query = search.trim().toLowerCase();
  if (query) {
    const matches = products.filter(product =>
      [product.name, product.brand, product.category, product.description]
        .some(value => value?.toLowerCase().includes(query))
    );
    return (
      <main className="shop-page storefront-home">
        <ProductGrid items={matches} onCart={onCart} onWish={onWish} wishlist={wishlist} title="Search results" />
      </main>
    );
  }

  const available = categoryNames(products);
  const categories = [...homeCategories.filter(category => available.includes(category)),
    ...available.filter(category => !homeCategories.includes(category))];
  const availableProducts = products.filter(product => product.stock !== 0);
  const featured = (availableProducts.length ? availableProducts : products).slice(0, 4);

  return (
    <main className="shop-page storefront-home">
      <section className="storefront-hero" aria-labelledby="storefront-title">
        <div className="storefront-hero-copy">
          <p className="storefront-kicker">The Shopora edit</p>
          <h1 id="storefront-title">Good style.<br /><em>Every day.</em></h1>
          <p className="storefront-intro">From the everyday essentials to the pieces that make the outfit.</p>
          <Link className="storefront-cta" to="/catalog" data-testid="shop-now-button">
            Shop the collection <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <div className="storefront-hero-media">
          <img src={images.woman} alt="" fetchPriority="high" />
        </div>
      </section>

      {categories.length > 0 && (
        <section className="storefront-section" aria-labelledby="storefront-categories">
          <div className="storefront-heading">
            <h2 id="storefront-categories">Shop by category</h2>
            <Link to="/catalog">View all <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="storefront-categories">
            {categories.map(category => {
              const photo = categoryPhotography[category] ||
                products.find(product => product.category === category && product.image)?.image;
              return (
                <Link to={categoryPath(category)} className="storefront-category" key={category}
                  data-testid={`category-${category.toLowerCase()}-tile`}>
                  {photo && <img src={photo} alt="" loading="lazy" />}
                  <span>{categoryLabel(category)} <ArrowUpRight size={17} aria-hidden="true" /></span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      <ProductGrid items={featured} onCart={onCart} onWish={onWish} wishlist={wishlist} title="New arrivals" />
    </main>
  );
}
function ListingPage({ products, onCart, onWish, wishlist, search = "" }) {
  const { category } = useParams();
  const [sort, setSort] = useState("Popular");
  const [subcategory, setSubcategory] = useState("");
  const catalog = products.filter(product => !category || product.category.toLowerCase() === category.toLowerCase());
  const subcategories = [...new Set(catalog.map(product => product.subcategory).filter(Boolean))].sort();
  const currentSubcategory = subcategories.includes(subcategory) ? subcategory : "";
  const query = search.trim().toLowerCase();
  const list = catalog.filter(product => {
    const searchable = [product.name, product.brand, product.category, product.subcategory, product.color]
      .filter(Boolean).join(" ").toLowerCase();
    return (!currentSubcategory || product.subcategory === currentSubcategory) && searchable.includes(query);
  });
  if (sort === "Price: Low to High") list.sort((a, b) => a.price - b.price);
  if (sort === "Price: High to Low") list.sort((a, b) => b.price - a.price);
  if (sort === "Rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  const displayName = categoryLabel(category) || "All products";

  return (
    <main className="listing-page">
      <div className="listing-header">
        <div>
          <p className="eyebrow dark-eyebrow">SHOPORA / CATEGORY</p>
          <h1>{displayName}</h1>
          <p>Carefully selected dresses and pieces tailored for modern everyday living.</p>

          {/* Category Filter Pills */}
          <div className="category-pills">
            {categoryNames(products).map((cat) => (
              <Link
                key={cat}
                to={categoryPath(cat)}
                className={`category-pill ${cat === category ? "active" : ""}`}
              >
                {categoryLabel(cat)}
              </Link>
            ))}
          </div>
        </div>
        <div className="listing-tools">
          <select aria-label="Subcategory" value={currentSubcategory} onChange={event => setSubcategory(event.target.value)}>
            <option value="">All subcategories</option>
            {subcategories.map(value => <option key={value}>{value}</option>)}
          </select>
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
  const product = products.find((p) => p.id === id);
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
          <p className="product-brand">{product.brand}</p>
          <h1>{product.name}</h1>
          {product.reviews > 0 && product.rating > 0 && (
            <div className="detail-rating">
              <Star size={14} fill="currentColor" /> {product.rating}
              <span>{product.reviews} customer reviews</span>
            </div>
          )}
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
              disabled={product.stock === 0}
              data-testid="detail-add-cart"
            >
              {product.stock === 0 ? "Out of stock" : <>Add to cart <ShoppingBag size={17} /></>}
            </button>
            <button
              className="outline-button"
              onClick={() => onCart(product, qty, size, color, true)}
              disabled={product.stock === 0}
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
              {product.stock === 0 ? "Out of stock" : product.stock > 0 ? `${product.stock} in stock` : "Check availability"}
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
function CheckoutPage({ cart, updateQty, remove, onOrderSaved, onOrderComplete, user }) {
  // 1: Cart, 2: Address, 3: Summary, 4: Payment, 5: Confirmation
  const [currentStep, setCurrentStep] = useState(1);

  const addressKey = `shopora.address.${user.id}`;
  const [address, setAddress] = useState(() => {
    try {
      const saved = sessionStorage.getItem(addressKey);
      if (saved) return JSON.parse(saved);
    } catch { /* Storage may be unavailable. */ }
    return { fullName: user.name, mobile: user.phone || "", houseAddress: "",
      city: "", state: "", pincode: "", saveAddress: false };
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const orderRequest = useRef(null);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [razorpayAvailable, setRazorpayAvailable] = useState(false);
  const [pendingOrder, setPendingOrder] = useState(null);
  const [checkoutError, setCheckoutError] = useState("");

  useEffect(() => {
    if (currentStep !== 4) return;
    const request = new AbortController();
    api("/api/payments/razorpay/availability", { signal: request.signal })
      .then(result => setRazorpayAvailable(result.available))
      .catch(() => {});
    return () => request.abort();
  }, [currentStep]);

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
      sessionStorage.setItem(addressKey, JSON.stringify(address));
    }
    setCurrentStep(3); // Proceed to Order Summary
  };

  // Payment confirmation & place order
  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    if (isProcessing) return;
    orderRequest.current ??= crypto.randomUUID();
    setIsProcessing(true);

    setCheckoutError("");
    try {
      const placed = pendingOrder || (await api("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: orderRequest.current,
          deliveryAddress: { fullName: address.fullName, mobile: address.mobile, address: address.houseAddress,
            city: address.city, state: address.state, pincode: address.pincode },
          items: cart.map(({ id, quantity, size }) => ({ id, quantity, size: size || "M" })),
          paymentMethod
        })
      })).order;
      let order = placed;
      if (awaitingRazorpay(placed)) {
        setPendingOrder(placed);
        onOrderSaved(placed);
        order = await payRazorpay(placed.id, user);
      }
      setPendingOrder(null);
      orderRequest.current = null;
      setConfirmedOrder(order);
      onOrderComplete(order);
      setCurrentStep(5);
    } catch (error) {
      setCheckoutError(error.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const steps = ["Bag", "Address", "Summary", "Payment", "Confirmation"].map((title, index) => ({ title, num: index + 1 }));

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
                if (!pendingOrder && !isProcessing && currentStep > st.num && currentStep !== 5) {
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
              <fieldset className="checkout-payment-options" disabled={isProcessing || !!pendingOrder}>
                <legend>Payment method</legend>
                <label className="checkout-payment-option">
                  <input type="radio" name="payment-method" checked={paymentMethod === "Cash on Delivery"}
                    onChange={() => setPaymentMethod("Cash on Delivery")} />
                  <Truck size={20} aria-hidden="true" />
                  <span><strong>Cash on Delivery</strong><small>Pay when your order arrives</small></span>
                </label>
                <label className="checkout-payment-option">
                  <input type="radio" name="payment-method" checked={paymentMethod === "Razorpay"}
                    disabled={!razorpayAvailable} onChange={() => setPaymentMethod("Razorpay")} />
                  <CreditCard size={20} aria-hidden="true" />
                  <span><strong>Razorpay</strong><small>{razorpayAvailable ? "UPI, cards and net banking" : "Currently unavailable"}</small></span>
                </label>
              </fieldset>
              {pendingOrder && <p className="subtitle">You can also resume this payment from <Link to="/orders">My Orders</Link>.</p>}
              {checkoutError && <p className="form-message error" role="alert">{checkoutError}</p>}
              <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
                <button
                  type="button"
                  className="outline-button"
                  disabled={isProcessing || !!pendingOrder}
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
                  {isProcessing ? "Processing…" : pendingOrder ? "Resume payment" : paymentMethod === "Razorpay" ? "Pay with Razorpay" : "Place order"} <ArrowUpRight size={17} />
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
function MyOrdersPage({ orders, user, onOrderComplete }) {
  const [paying, setPaying] = useState(null);
  const [paymentError, setPaymentError] = useState("");
  async function resumePayment(order) {
    setPaying(order.id);
    setPaymentError("");
    try {
      onOrderComplete(await payRazorpay(order.id, user));
    } catch (error) {
      setPaymentError(error.message);
    } finally {
      setPaying(null);
    }
  }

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
      {paymentError && <p className="form-message error" role="alert">{paymentError}</p>}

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
                      Placed on: {new Date(ord.createdAt).toLocaleDateString("en-IN", {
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
                {!isCancelled && !awaitingRazorpay(ord) && (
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
                    {awaitingRazorpay(ord) && (
                      <button className="outline-button" type="button" disabled={!!paying}
                        onClick={() => resumePayment(ord)}>
                        {paying === ord.id ? "Checking payment…" : "Resume payment"}
                      </button>
                    )}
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
function AdminPage({ products, orders, customers, user, profile, onLogout, onRenameCategory, onUpdateCustomer, onAddProduct, onUpdateProduct, onDeleteProduct, onUpdateOrderStatus }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [categoryFeedback, setCategoryFeedback] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  // New product form state
  const [productForm, setProductForm] = useState({
    name: "",
    brand: "SHOPORA EDIT",
    category: "Women",
      subcategory: "",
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
        const data = await api("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ data: base64 })
        });
        setProductForm((prev) => ({ ...prev, image: data.url }));
      } catch (error) {
        setImagePreview(productForm.image);
        window.alert(error.message);
      } finally {
        setUploadingImage(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!productForm.name || !productForm.price) {
      alert("Please provide product name and price.");
      return;
    }

    const payload = {
      ...productForm,
      price: Number(productForm.price),
      original: productForm.original ? Number(productForm.original) : Math.round(Number(productForm.price) * 1.5),
      stock: Number(productForm.stock),
      sizes: productForm.sizes.split(",").map((s) => s.trim()).filter(Boolean),
      image: productForm.image || "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=compress&cs=tinysrgb&w=900"
    };

    if (editingProduct) {
      if (!await onUpdateProduct(editingProduct.id, payload)) return;
      setEditingProduct(null);
    } else {
      if (!await onAddProduct(payload)) return;
    }

    setShowAddModal(false);
    setImagePreview("");
    setProductForm({
      name: "",
      brand: "SHOPORA EDIT",
      category: "Women",
      subcategory: "",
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
      subcategory: p.subcategory || "",
      price: p.price,
      original: p.original,
      color: p.color || "Standard",
      sizes: Array.isArray(p.sizes) ? p.sizes.join(", ") : "S, M, L, XL",
      stock: p.stock ?? 0,
      description: p.description || "",
      image: p.image
    });
    setImagePreview(p.image);
    setShowAddModal(true);
  };

  const sections = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "products", label: "Products", icon: Package },
    { id: "categories", label: "Categories", icon: Tags },
    { id: "orders", label: "Orders", icon: ShoppingBag },
    { id: "customers", label: "Customers", icon: Users },
    { id: "profile", label: "Profile", icon: User }
  ];
  const paidRevenue = orders.filter(order => order.paymentStatus === "Paid" && order.status !== "Cancelled")
    .reduce((sum, order) => sum + order.total, 0);
  const pendingPayments = orders.filter(awaitingRazorpay).length;
  const metrics = [
    { label: "Paid revenue", value: money(paidRevenue), icon: Wallet },
    { label: "Orders", value: orders.length.toLocaleString("en-IN"), icon: ShoppingBag },
    { label: "Active products", value: products.length.toLocaleString("en-IN"), icon: Package },
    { label: "Customers", value: customers.length.toLocaleString("en-IN"), icon: Users }
  ];

  return (
    <main className="admin-shell">
      <div className="admin-topbar">
        <span className="admin-identity"><span className="brand-mark" aria-hidden="true"><span /></span> SHOPORA <small>Admin</small></span>
        <div className="admin-account">
          <span aria-hidden="true">{user.name.trim().charAt(0).toUpperCase()}</span>
          <strong>{user.name}</strong>
        </div>
      </div>
      <div className="admin-workspace">
      <nav className="admin-tabs" aria-label="Admin navigation">
        {sections.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" className={`admin-tab ${activeTab === id ? "active" : ""}`}
            aria-current={activeTab === id ? "page" : undefined} onClick={() => setActiveTab(id)}>
            <Icon size={18} aria-hidden="true" /><span>{label}</span>
          </button>
        ))}
        <button type="button" className="admin-tab admin-logout" onClick={onLogout}>
          <LogOut size={18} aria-hidden="true" /><span>Log out</span>
        </button>
      </nav>

      <div className="admin-content">
      <div className="admin-header">
        <div>
          <h1>{sections.find(section => section.id === activeTab).label}</h1>
          {activeTab === "overview" && <p>Welcome back, {user.name}.</p>}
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
      subcategory: "",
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

      {activeTab === "overview" && (
        <>
          <div className="admin-metrics">
            {metrics.map(({ label, value, icon: Icon }) => (
              <section key={label} className="admin-metric">
                <span className="admin-metric-icon"><Icon size={19} aria-hidden="true" /></span>
                <h2>{label}</h2>
                <strong>{value}</strong>
              </section>
            ))}
          </div>
          {pendingPayments > 0 && (
            <div className="admin-payment-notice">
              <Clock3 size={18} aria-hidden="true" />
              <span>{pendingPayments} {pendingPayments === 1 ? "order is" : "orders are"} awaiting Razorpay payment.</span>
              <button type="button" onClick={() => setActiveTab("orders")}>View orders</button>
            </div>
          )}
          <section className="admin-recent">
            <header><h2>Recent orders</h2><button type="button" onClick={() => setActiveTab("orders")}>All orders <ArrowRight size={15} /></button></header>
            {orders.length === 0 ? <p className="admin-recent-empty">No orders yet.</p> : (
              <ul>
                {orders.slice(0, 5).map(order => (
                  <li key={order.id}>
                    <div><strong>{order.customer.name}</strong><small>{order.id}</small></div>
                    <span className={`admin-status ${order.paymentStatus === "Paid" ? "paid" : ""}`}>{order.status}</span>
                    <b>{money(order.total)}</b>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      )}
      {activeTab === "categories" && (
        <form className="checkout-form checkout-card" onSubmit={async event => {
          event.preventDefault();
          const data = Object.fromEntries(new FormData(event.currentTarget));
          setCategoryFeedback(await onRenameCategory(data) ? "Category updated." : "");
        }}>
          <h2>Rename or merge a category</h2>
          <label>Category
            <select name="from" required>
              {categoryNames(products).map(category => <option key={category}>{category}</option>)}
            </select>
          </label>
          <label>Destination name<input name="to" required maxLength={80} /></label>
          <button className="primary-button" disabled={!products.length}>Save category</button>
          {categoryFeedback && <p role="status">{categoryFeedback}</p>}
        </form>
      )}
      {activeTab === "customers" && (
        <div className="admin-table-wrap"><table className="admin-table">
          <thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Phone</th><th scope="col">Actions</th></tr></thead>
          <tbody>{customers.map(customer => <tr key={customer.id}>
            <td>{customer.name}</td><td>{customer.email}</td><td>{customer.phone}</td>
            <td><button className="admin-btn" onClick={() => setEditingCustomer(customer)}>Edit contact</button></td>
          </tr>)}</tbody>
        </table></div>
      )}
      {activeTab === "customers" && editingCustomer && (
        <ContactForm key={editingCustomer.id} account={editingCustomer} onSave={async data => {
          if (await onUpdateCustomer(editingCustomer.id, data)) {
            setEditingCustomer(null);
            return true;
          }
          return false;
        }} />
      )}
      {activeTab === "profile" && profile}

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
                    {new Date(ord.createdAt).toLocaleDateString("en-IN", {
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
                    {ord.status === "Delivered" && ord.paymentStatus === "Pending COD" && (
                      <button className="admin-btn" onClick={() => onUpdateOrderStatus(ord.id, { recordPayment: true })}>
                        Record payment
                      </button>
                    )}
                  </td>
                  <td>
                    <select
                      value={ord.status}
                      aria-label={`Order status for ${ord.id}`}
                      disabled={awaitingRazorpay(ord)}
                      onChange={(e) => onUpdateOrderStatus(ord.id, { status: e.target.value })}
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
                      {awaitingRazorpay(ord) && <option value="Awaiting payment">Awaiting payment</option>}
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
                    JPEG or PNG, up to 5 MB.
                  </span>
                  <input
                    id="file-upload-input"
                    type="file"
                    accept="image/jpeg,image/png"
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

              <div>
                <label className="field-label" htmlFor="product-subcategory">Subcategory</label>
                <input id="product-subcategory" value={productForm.subcategory}
                  onChange={event => setProductForm({ ...productForm, subcategory: event.target.value })} />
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
                  <label className="field-label" htmlFor="product-category">Category *</label>
                  <input id="product-category" list="product-categories" required maxLength={80}
                    value={productForm.category}
                    onChange={event => setProductForm({ ...productForm, category: event.target.value })} />
                  <datalist id="product-categories">
                    {categoryNames(products).map(category => <option key={category} value={category} />)}
                  </datalist>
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
      </div>
      </div>
    </main>
  );
}

// ─────────────────────────────────────────────────────────────
// 11. ProfilePage Component (EXACT PROFILE DESIGN + NEW LINKS)
// ─────────────────────────────────────────────────────────────
function ContactForm({ account, onSave }) {
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      setSaved(await onSave(Object.fromEntries(new FormData(event.currentTarget))));
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="checkout-card checkout-form" onSubmit={submit}>
      <h2>Contact information</h2>
      <label>Name<input required name="name" defaultValue={account.name} maxLength={120} /></label>
      <label>Phone<input required type="tel" name="phone" defaultValue={account.phone || ""} /></label>
      <button className="primary-button" disabled={saving}>Save contact</button>
      {saved && <p role="status">Contact information updated.</p>}
    </form>
  );
}

function ProfilePage({ user, onUpdateProfile, onPasswordChanged, onLogout }) {
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  async function changePassword(event) {
    event.preventDefault();
    setMessage("");
    setSaving(true);
    try {
      await api("/api/auth/change-password", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(event.currentTarget)))
      });
      onPasswordChanged();
    } catch (error) {
      setMessage(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="simple-page">
      <h1>My profile</h1>
      <div className="profile-card">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div><h2>{user.name}</h2><p>{user.email}</p><p>{user.phone}</p></div>
      </div>
      <ContactForm account={user} onSave={onUpdateProfile} />
      <form className="checkout-card checkout-form" onSubmit={changePassword}>
        <h2>Change password</h2>
        <label>Current password<input required type="password" name="currentPassword" autoComplete="current-password" /></label>
        <label>New password<input required type="password" name="newPassword" autoComplete="new-password" /></label>
        <label>Confirm new password<input required type="password" name="confirmPassword" autoComplete="new-password" /></label>
        {message && <p role="alert">{message}</p>}
        <button className="primary-button" disabled={saving}>Update password</button>
      </form>
      <button className="outline-button" onClick={onLogout}>Log out</button>
    </main>
  );
}

function StoreApp({ user, admin = false, onSignIn }) {
  const navigate = useNavigate();
  const loginPath = admin ? "/admin/login" : "/login";
  const logout = () => signOut(onSignIn, navigate, loginPath);
  const passwordChanged = () => {
    onSignIn(null);
    navigate(loginPath, { state: { passwordResetSuccess: "Password updated. Sign in again." }, replace: true });
  };
  const shoppingQueue = useRef(Promise.resolve());
  const shoppingPath = "/api/customer/shopping-list";
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState("");
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const request = { signal: controller.signal };
    Promise.all([
      api("/api/products", request),
      api(admin ? "/api/admin/orders" : "/api/orders", request),
      admin ? api("/api/admin/customers", request) : Promise.resolve({ items: [] }),
      admin ? Promise.resolve({ cart: [], wishlist: [] }) : api(shoppingPath, request)
    ]).then(([catalog, history, accounts, shopping]) => {
      setProducts(catalog.items);
      setOrders(history.items);
      setCustomers(accounts.items);
      setCart(shopping.cart);
      setWishlist(shopping.wishlist);
      setBusy(false);
    }).catch(error => {
      if (!controller.signal.aborted) {
        setLoadError(error.message);
        setBusy(false);
      }
    });
    return () => controller.abort();
  }, [admin]);

  function queueShopping(update, onSuccess) {
    shoppingQueue.current = shoppingQueue.current.then(async () => {
      const result = await mutate(shoppingPath, update ? "PATCH" : "GET", update);
      if (result) {
        setCart(result.cart);
        setWishlist(result.wishlist);
        onSuccess?.();
      }
    });
    return shoppingQueue.current;
  }

  const addCart = (product, quantity = 1, size = product.sizes?.[0] || "M", _color, buyNow = false) =>
    queueShopping({ action: "ADD", productId: product.id, quantity, size }, () => {
      setToast(`${product.name} added to bag`);
      setTimeout(() => setToast(""), 2200);
      if (buyNow) navigate("/checkout");
    });

  const updateQty = (item, delta) => queueShopping({
    action: delta > 0 ? "ADD" : "DECREASE", productId: item.id, size: item.size
  });

  const remove = item => queueShopping({ action: "REMOVE", productId: item.id, size: item.size });

  const wish = product => queueShopping({
    action: wishlist.some(item => item.id === product.id) ? "UNSAVE" : "SAVE", productId: product.id
  });

  const saveOrder = newOrder => setOrders(previous => [newOrder, ...previous.filter(order => order.id !== newOrder.id)]);

  const handleOrderComplete = newOrder => {
    saveOrder(newOrder);
    setCart([]);
    queueShopping();
  };

  async function mutate(path, method, body) {
    try {
      return await api(path, {
        method, headers: { "Content-Type": "application/json" },
        body: body == null ? undefined : JSON.stringify(body)
      });
    } catch (error) {
      setToast(error.message);
      return null;
    }
  }

  const handleAddProduct = async product => {
    const data = await mutate("/api/products", "POST", product);
    if (data) setProducts(previous => [data.item, ...previous]);
    return Boolean(data);
  };
  const handleUpdateProduct = async (id, updates) => {
    const data = await mutate(`/api/products/${encodeURIComponent(id)}`, "PUT", updates);
    if (data) setProducts(previous => previous.map(product => product.id === id ? data.item : product));
    return Boolean(data);
  };
  const handleDeleteProduct = async id => {
    if (await mutate(`/api/products/${encodeURIComponent(id)}`, "DELETE")) {
      setProducts(previous => previous.filter(product => product.id !== id));
    }
  };
  const handleUpdateOrderStatus = async (id, updates) => {
    const data = await mutate(`/api/orders/${encodeURIComponent(id)}/status`, "PATCH", updates);
    if (data) setOrders(previous => previous.map(order => order.id === id ? data.order : order));
  };

  const updateProfile = async updates => {
    const data = await mutate("/api/auth/me", "PATCH", updates);
    if (data) onSignIn(data.user);
    return Boolean(data);
  };
  const updateCustomer = async (id, updates) => {
    const data = await mutate(`/api/admin/customers/${encodeURIComponent(id)}`, "PATCH", updates);
    if (data) setCustomers(previous => previous.map(customer => customer.id === id ? data.user : customer));
    return Boolean(data);
  };
  const renameCategory = async updates => {
    const data = await mutate("/api/admin/categories", "PATCH", updates);
    if (data) setProducts(data.items);
    return Boolean(data);
  };

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      {!admin && <StoreNav
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onSearch={setSearch}
        categories={categoryNames(products)}
        activeUser={user}
        onLogout={logout}
      />}
      {busy && <p className="simple-page" role="status">Loading…</p>}
      {loadError && <p className="simple-page" role="alert">{loadError} <button onClick={() => window.location.reload()}>Retry</button></p>}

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

      {!busy && !loadError && (admin ? (
        <AdminPage products={products} orders={orders} customers={customers} user={user} onLogout={logout}
          profile={<ProfilePage user={user} onUpdateProfile={updateProfile} onLogout={logout} onPasswordChanged={passwordChanged} />}
          onAddProduct={handleAddProduct} onUpdateProduct={handleUpdateProduct}
          onDeleteProduct={handleDeleteProduct} onUpdateOrderStatus={handleUpdateOrderStatus}
          onRenameCategory={renameCategory} onUpdateCustomer={updateCustomer} />
      ) : <Routes>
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
          path="/catalog"
          element={<ListingPage products={products} onCart={addCart} onWish={wish} wishlist={wishlist} search={search} />}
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
              user={user}
              cart={cart}
              updateQty={updateQty}
              remove={remove}
              onOrderSaved={saveOrder}
              onOrderComplete={handleOrderComplete}
            />
          }
        />
        <Route
          path="/checkout"
          element={
            <CheckoutPage
              user={user}
              cart={cart}
              updateQty={updateQty}
              remove={remove}
              onOrderSaved={saveOrder}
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
          element={<MyOrdersPage orders={orders} user={user} onOrderComplete={handleOrderComplete} />}
        />
        <Route path="/profile" element={<ProfilePage user={user} onUpdateProfile={updateProfile} onLogout={logout} onPasswordChanged={passwordChanged} />} />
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
      </Routes>)}

      {!admin && <ShoppingAssistant onCart={addCart} />}
    </>
  );
}

// ─────────────────────────────────────────────────────────────
// 14. Root App Routing
// ─────────────────────────────────────────────────────────────
function AppRoutes() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    const expire = () => setUser(null);
    window.addEventListener("shopora-session-expired", expire);
    fetch("/api/auth/me", { signal: controller.signal }).then(async response => {
      if (response.status === 401 || response.status === 403) return;
      if (!response.ok) throw new Error("Could not verify your session.");
      setUser((await response.json()).user);
    }).catch(error => {
      if (!controller.signal.aborted) setError(error.message);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => {
      controller.abort();
      window.removeEventListener("shopora-session-expired", expire);
    };
  }, []);

  const acceptSession = nextUser => {
    setError("");
    setUser(nextUser);
  };

  if (loading) return <p className="simple-page" role="status">Checking session…</p>;


  return (
    <>
    {error && <p className="simple-page form-message error" role="alert">SHOPORA could not reach the session service. <button onClick={() => window.location.reload()}>Retry</button></p>}
    <Routes>
      <Route path="/" element={<Navigate to={user?.role === "ROLE_ADMIN" ? "/admin" : user ? "/shop" : "/login"} replace />} />
      <Route path="/login" element={user?.role === "ROLE_CUSTOMER" ? <Navigate to="/shop" replace /> : <LoginPage key="customer" onSignIn={acceptSession} />} />
      <Route path="/admin/login" element={user?.role === "ROLE_ADMIN" ? <Navigate to="/admin" replace /> : <LoginPage admin key="admin" onSignIn={acceptSession} />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/verify-otp" element={<VerifyOtpPage />} />
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/create-account" element={<CreateAccountPage onSignIn={acceptSession} />} />
      <Route path="/admin/*" element={user?.role === "ROLE_ADMIN"
        ? <StoreApp admin key={user.id} user={user} onSignIn={acceptSession} />
        : <Navigate to={user?.role === "ROLE_CUSTOMER" ? "/shop" : "/admin/login"} replace />} />
      <Route path="*" element={user?.role === "ROLE_CUSTOMER"
        ? <StoreApp key={user.id} user={user} onSignIn={acceptSession} />
        : <Navigate to={user?.role === "ROLE_ADMIN" ? "/admin" : "/login"} replace />} />
    </Routes>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
