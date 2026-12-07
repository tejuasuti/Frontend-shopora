import { ShoppingBag } from 'lucide-react';
import './HeroSection.css';

/**
 * Left-side hero section with shopping visual and overlay text.
 */
function HeroSection() {
  return (
    <div className="hero">
      {/* Full-bleed gradient background with decorative elements */}
      <div className="hero__bg">
        {/* Abstract shopping-themed decorative shapes */}
        <div className="hero__shape hero__shape--1" />
        <div className="hero__shape hero__shape--2" />
        <div className="hero__shape hero__shape--3" />
        <div className="hero__shape hero__shape--4" />

        {/* Shopping bag icons as subtle decoration */}
        <div className="hero__floating hero__floating--1">
          <ShoppingBag size={32} strokeWidth={1.2} />
        </div>
        <div className="hero__floating hero__floating--2">
          <ShoppingBag size={24} strokeWidth={1.2} />
        </div>
        <div className="hero__floating hero__floating--3">
          <ShoppingBag size={40} strokeWidth={1.2} />
        </div>
      </div>

      {/* Content overlay */}
      <div className="hero__content">
        <div className="hero__badge">
          <ShoppingBag size={18} strokeWidth={1.8} />
          <span>SHOPORA</span>
        </div>

        <h1 className="hero__title">
          Your Style,
          <br />
          Your Story.
        </h1>

        <p className="hero__subtitle">
          Discover products you love. Shop smarter, live better.
        </p>

        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">50K+</span>
            <span className="hero__stat-label">Products</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">120+</span>
            <span className="hero__stat-label">Brands</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">99%</span>
            <span className="hero__stat-label">Happy Shoppers</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
