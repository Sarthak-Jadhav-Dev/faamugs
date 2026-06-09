'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Lenis from 'lenis';

/* =============================================
   TYPES
   ============================================= */

interface CartItem {
  id: number;
  name: string;
  price: number;
  qty: number;
  image: string;
}

interface Product {
  id: number;
  name: string;
  desc: string;
  price: number;
  oldPrice?: number;
  image: string;
  tags: { label: string; type: string }[];
  category: string;
  redirect?: string;
}

/* =============================================
   DATA
   ============================================= */

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'GG Grind Mug',
    desc: "For those who grind 24/7. Controller print. Retro vibes.",
    price: 24.99,
    oldPrice: 32.00,
    image: '/mug-gg-grind.png',
    tags: [{ label: 'Gamer Edition', type: 'gamer' }, { label: 'Sale', type: 'sale' }],
    category: 'gamer',
  },
  {
    id: 2,
    name: 'Titan Slayer Mug',
    desc: "Dedicate your heart to this mug. Perfect for anime marathons.",
    price: 22.99,
    image: '/mug-respawn.png',
    tags: [{ label: 'Anime', type: 'new' }],
    category: 'anime',
  },
  {
    id: 3,
    name: 'Hero Landing Mug',
    desc: 'Not all heroes wear capes. Some just drink coffee.',
    price: 26.99,
    oldPrice: 32.00,
    image: '/mug-level-up.png',
    tags: [{ label: 'Superhero', type: 'new' }, { label: 'Sale', type: 'sale' }],
    category: 'superhero',
  },
  {
    id: 4,
    name: 'Boss Mode Mug',
    desc: "Because you're not just a player — you're the boss.",
    price: 28.99,
    image: '/mug-boss-mode.png',
    tags: [{ label: 'Sigma', type: 'new' }],
    category: 'sigma',
  },
  {
    id: 5,
    name: 'Custom Brand Mug',
    desc: 'Your logo. Your colors. Minimum 24 units.',
    price: 18.99,
    image: '/mug-custom-business.png',
    tags: [{ label: 'Custom', type: 'custom' }],
    category: 'custom',
  },
  {
    id: 6,
    name: 'Doge To Moon Mug',
    desc: 'Much wow. Very coffee. Such mug.',
    price: 24.99,
    oldPrice: 29.99,
    image: '/mug-boss-mode.png',
    tags: [{ label: 'Meme', type: 'custom' }, { label: 'Sale', type: 'sale' }],
    category: 'memes',
  },
  {
    id: 7,
    name: 'AFK Mug',
    desc: 'Away from keyboard. Never away from coffee.',
    price: 21.99,
    image: '/mug-respawn.png',
    tags: [{ label: 'Gamer Edition', type: 'gamer' }],
    category: 'gamer',
  },
  {
    id: 8,
    name: 'No Cap Mug',
    desc: "No cap — this is the best mug you'll ever own.",
    price: 23.99,
    image: '/mug-gg-grind.png',
    tags: [{ label: 'Quotes', type: 'new' }],
    category: 'quotes',
  },
];

const FAQS = [
  {
    q: 'What mugs do you actually sell?',
    a: "FAAMUGS sells high-quality 11oz and 15oz ceramic mugs with bold, relatable prints. We've got collections for Gamers, Anime fans, Superhero lovers, Sigma mindset, Memes, Quotes, and fully Custom designs for businesses.",
  },
  {
    q: 'How do I place a custom order?',
    a: 'Easy. Hit the "Get Custom Quote" button, upload your logo or design, pick your quantity (min 24 units for business orders), and we\'ll send you a mockup within 24 hours. GG.',
  },
  {
    q: "What's the print quality like?",
    a: "Not your grandma's printed mug. We use sublimation printing — that means vibrant, wrap-around prints that don't crack, peel, or fade. Dishwasher safe up to 500 washes. We're built different.",
  },
  {
    q: 'How long does shipping take?',
    a: 'Standard mugs ship in 3–5 business days. Custom orders take 7–14 business days from approval. We ship globally — yeah, even to that server room in the middle of nowhere.',
  },
  {
    q: 'Do you offer bulk discounts?',
    a: "Oh absolutely. Orders of 24+ mugs get 15% off. 50+ mugs? 25% off. 100+ and we're basically giving them away. Hit us up for a quote — your CFO will love you.",
  },
  {
    q: 'What if my mug arrives damaged?',
    a: "We pack our mugs like we're shipping nuclear codes. But if something goes wrong in transit, just snap a pic and contact us within 48 hours of delivery. We'll send a replacement, no drama.",
  },
];

const REVIEWS = [
  {
    text: '"Got the GG Grind mug for my stream setup and I\'ve had 12 people ask where to buy it during live sessions. My merch game is level 9000 now."',
    name: 'xXDarkRaiderXx',
    tag: 'Verified Gamer',
    avatar: 'D',
    color: '#52489C',
    stars: 5,
  },
  {
    text: '"Ordered 50 custom mugs for our team offsite. Our CEO literally said it was the best swag he\'d ever seen. Budget approved for 200 more."',
    name: 'Sarah K.',
    tag: 'Startup Founder',
    avatar: 'S',
    color: '#4062BB',
    stars: 5,
  },
  {
    text: '"The RESPAWN mug is genuinely my personality in mug form. My wife hates it. I love it. 10/10 would recommend to every gamer."',
    name: 'ProGamer_Raj',
    tag: 'Verified Buyer',
    avatar: 'R',
    color: '#FF5714',
    stars: 5,
  },
  {
    text: '"Quick shipping, packaging was solid, and the print quality? Absolutely no cap — best mug I\'ve ever owned. Already ordered 3 more for gifts."',
    name: 'Emma T.',
    tag: 'Gamer Edition Fan',
    avatar: 'E',
    color: '#59C3C3',
    stars: 5,
  },
  {
    text: '"Used FAAMUGS for our agency\'s client gifting this quarter. Every single client texted us within a day of receiving them. That\'s brand recall."',
    name: 'Marcus W.',
    tag: 'Agency Owner',
    avatar: 'M',
    color: '#52489C',
    stars: 5,
  },
  {
    text: '"The Level Up mug is the first thing clients see when they walk into my office. Already got asked where I bought it twice this week."',
    name: 'Priya D.',
    tag: 'Business Owner',
    avatar: 'P',
    color: '#4062BB',
    stars: 5,
  },
];

/* Instagram SVG — reused in multiple places */
function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

/* =============================================
   COMPONENT: Announcement Bar
   ============================================= */

function AnnouncementBar() {
  const items = [
    { icon: '🚚', text: 'Free shipping on orders over', highlight: '$35' },
    { icon: '⚡', text: 'Use code', highlight: 'MUGLIFE' },
    { icon: '🎮', text: 'Gamer Edition just dropped —', highlight: 'Shop Now' },
    { icon: '🏢', text: 'Custom business orders starting at', highlight: '24 units' },
    { icon: '⭐', text: 'Rated 4.9/5 by', highlight: '2,400+ mugheads' },
    { icon: '🚚', text: 'Free shipping on orders over', highlight: '$35' },
    { icon: '⚡', text: 'Use code', highlight: 'MUGLIFE' },
    { icon: '🎮', text: 'Gamer Edition just dropped —', highlight: 'Shop Now' },
    { icon: '🏢', text: 'Custom business orders starting at', highlight: '24 units' },
    { icon: '⭐', text: 'Rated 4.9/5 by', highlight: '2,400+ mugheads' },
  ];

  return (
    <div className="announcement-bar">
      <div className="announcement-bar__track">
        {items.map((item, i) => (
          <div className="announcement-bar__item" key={i}>
            <span>{item.icon}</span>
            {item.text} <span>{item.highlight}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =============================================
   COMPONENT: Navigation
   ============================================= */

function Navigation({
  cartCount,
  onCartOpen,
  onSearchOpen,
}: {
  cartCount: number;
  onCartOpen: () => void;
  onSearchOpen: () => void;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Shop All', href: '#products' },
    { label: 'Gamer Edition', href: '#products' },
    { label: 'Custom Orders', href: '#custom' },
    { label: 'About', href: '#about' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <nav className="nav">
        <div className="container nav__inner">
          <a href="#" className="nav__logo">
            <Image
              src="/FAAMUGS-text.png"
              alt="FAAMUGS Logo"
              width={64}
              height={64}
              priority
              style={{ objectFit: 'cover', borderRadius: '50%', border: '2px solid white' }}
            />
            <span className="nav__logo-text">
              FAA<span>MUGS</span>
            </span>
          </a>

          <div className="nav__links">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href} className="nav__link">
                {link.label}
              </a>
            ))}
          </div>

          <div className="nav__actions">
            <button
              id="search-toggle"
              className="nav__icon-btn"
              onClick={onSearchOpen}
              aria-label="Search"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <line x1="16.5" y1="16.5" x2="22" y2="22" />
              </svg>
            </button>

            <button className="nav__icon-btn" aria-label="Account">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>

            <button
              id="cart-toggle"
              className="nav__icon-btn"
              onClick={onCartOpen}
              aria-label="Cart"
              style={{ position: 'relative' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {cartCount > 0 && (
                <span className="nav__cart-badge">{cartCount}</span>
              )}
            </button>

            <a href="#products" className="btn-primary nav__cta">
              Shop Now
            </a>

            <button
              className="nav__hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              id="hamburger-btn"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      <div className={`nav__mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <button
          className="nav__mobile-close"
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          ✕
        </button>
        <div className="nav__mobile-links">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav__mobile-link"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#products"
            className="btn-primary"
            style={{ marginTop: '24px', justifyContent: 'center' }}
            onClick={() => setMobileOpen(false)}
          >
            Shop Now
          </a>
        </div>
      </div>
    </>
  );
}

/* =============================================
   COMPONENT: Hero
   ============================================= */

function Hero() {
  return (
    <section className="hero">
      <div className="hero__bg-decor">
        <div className="hero__bg-circle hero__bg-circle--1" />
        <div className="hero__bg-circle hero__bg-circle--2" />
      </div>

      <div className="container" style={{ display: 'contents' }}>
        <div className="hero__content" style={{ padding: '96px 0 96px 24px', maxWidth: '600px' }}>
          <div className="hero__badge">
            🎮 &nbsp; New: Gamer Edition is here
          </div>

          <h1 className="hero__headline">
            Mugs That<br />
            <span className="yellow">Slap</span>{' '}
            <span className="outlined">Hard.</span>
          </h1>

          <p className="hero__subheadline">
            High-quality ceramic mugs with bold, relatable prints for teen gamers
            and businesses who refuse to be boring. Level up your sip.
          </p>

          <div className="hero__ctas">
            <a href="#products" className="btn-primary">
              Shop the Drop ⚡
            </a>
            <a
              href="https://www.instagram.com/faamugs"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-light"
            >
              Get Custom Quote
            </a>
          </div>

          <div className="hero__stats">
            <div>
              <div className="hero__stat-value">4.9★</div>
              <div className="hero__stat-label">Average Rating</div>
            </div>
            <div>
              <div className="hero__stat-value">2.4k+</div>
              <div className="hero__stat-label">Happy Mugheads</div>
            </div>
            <div>
              <div className="hero__stat-value">48hrs</div>
              <div className="hero__stat-label">Custom Mockup</div>
            </div>
          </div>
        </div>

        <div className="hero__image" style={{ paddingRight: '24px' }}>
          <Image
            src="/hero-mug-collection.png"
            alt="FAAMUGS collection — bold gaming mugs"
            width={560}
            height={420}
            priority
            style={{ borderRadius: '16px', objectFit: 'cover' }}
          />
          <div className="hero__image-badge">
            <strong>🔥 Trending</strong>
            GG Grind Mug — $24.99
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: Features Strip
   ============================================= */

function FeaturesStrip() {
  const items = [
    { icon: '🏆', text: 'Premium Sublimation Print' },
    { icon: '🍽️', text: 'Dishwasher Safe' },
    { icon: '🎨', text: 'Custom Designs Available' },
    { icon: '📦', text: 'Ships in 3–5 Days' },
    { icon: '♻️', text: 'Eco-Friendly Packaging' },
    { icon: '💎', text: 'Crack & Fade Resistant' },
    { icon: '🌍', text: 'Ships Worldwide' },
    { icon: '🏆', text: 'Premium Sublimation Print' },
    { icon: '🍽️', text: 'Dishwasher Safe' },
    { icon: '🎨', text: 'Custom Designs Available' },
    { icon: '📦', text: 'Ships in 3–5 Days' },
    { icon: '♻️', text: 'Eco-Friendly Packaging' },
    { icon: '💎', text: 'Crack & Fade Resistant' },
    { icon: '🌍', text: 'Ships Worldwide' },
  ];

  return (
    <div className="features-strip">
      <div className="features-strip__track">
        {items.map((item, i) => (
          <div className="features-strip__item" key={i}>
            <span className="features-strip__icon">{item.icon}</span>
            <span className="features-strip__text">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =============================================
   COMPONENT: Feature Cards
   ============================================= */

function FeaturesSection() {
  const cards = [
    {
      icon: '🎨',
      iconClass: 'yellow',
      title: 'Bold Prints That Pop',
      text: 'Sublimation printing wraps every mug edge-to-edge. No peeling, no cracking, no fading. Just pure sauce.',
    },
    {
      icon: '🛡️',
      iconClass: 'red',
      title: 'Built to Last',
      text: 'Dishwasher-safe ceramic with prints rated for 500+ washes. Your mug will outlive your gaming chair.',
    },
    {
      icon: '⚡',
      iconClass: 'blue',
      title: 'Fast Custom Quotes',
      text: 'Upload your logo, pick your quantity, get a mockup in 48 hours. No back-and-forth BS.',
    },
    {
      icon: '🌍',
      iconClass: 'teal',
      title: 'Ships Everywhere',
      text: 'From Mumbai to Miami. If you can order there, we can ship there. Minimal drama, maximum mug.',
    },
  ];

  return (
    <section className="features-section" id="about">
      <div className="container">
        <div className="features-section__header reveal">
          <span className="section-label">Why FAAMUGS</span>
          <h2 className="features-section__title section-title">
            We&apos;re Not Just Any Mug Brand
          </h2>
          <p className="features-section__desc">
            Most mugs are boring. We fixed that. FAAMUGS are bold, playful,
            and built for people with actual personality.
          </p>
        </div>

        <div className="features-grid">
          {cards.map((card, i) => (
            <div
              className={`feature-card reveal reveal-delay-${i + 1}`}
              key={card.title}
            >
              <div className={`feature-card__icon feature-card__icon--${card.iconClass}`}>
                {card.icon}
              </div>
              <h3 className="feature-card__title">{card.title}</h3>
              <p className="feature-card__text">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Instagram follow CTA — inside About section */}
        <a
          href="https://www.instagram.com/faamugs"
          target="_blank"
          rel="noopener noreferrer"
          className="about-ig-banner reveal"
          id="about-instagram-link"
        >
          <div className="about-ig-banner__left">
            <span className="about-ig-banner__icon">
              <InstagramIcon size={28} />
            </span>
            <div>
              <div className="about-ig-banner__title">Follow us on Instagram</div>
              <div className="about-ig-banner__sub">@faamugs — new drops, behind-the-scenes &amp; exclusive deals 🔥</div>
            </div>
          </div>
          <span className="about-ig-banner__cta">
            Follow Now ↗
          </span>
        </a>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: Products Section
   ============================================= */

function ProductsSection({
  onAddToCart,
}: {
  onAddToCart: (product: Product) => void;
}) {
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Mugs' },
    { id: 'gamer', label: 'For Gamers' },
    { id: 'anime', label: 'Anime' },
    { id: 'superhero', label: "Superhero's" },
    { id: 'sigma', label: 'Sigma' },
    { id: 'memes', label: 'Memes' },
    { id: 'quotes', label: 'Quotes' },
    { id: 'custom', label: 'Custom' },
  ];

  const filtered = PRODUCTS.filter((p) => {
    if (activeTab === 'all') return true;
    return p.category === activeTab || p.category === 'both';
  });

  return (
    <section className="products-section" id="products">
      <div className="container">
        <div className="products-section__header reveal">
          <div>
            <span className="section-label">Our Collection</span>
            <h2 className="products-section__title">
              Pick Your Drip 🔥
            </h2>
            <p className="products-section__subtitle">
              Every mug is a mood. Find yours.
            </p>
          </div>

          <div className="products-section__tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                id={`tab-${tab.id}`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="products-grid">
          {filtered.map((product, i) => (
            <div
              className="product-card product-card-animate"
              style={{ animationDelay: `${i * 0.08}s` }}
              key={`${product.id}-${activeTab}`}
            >
              <div className="product-card__image">
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={400}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="product-card__tags">
                  {product.tags.map((tag) => (
                    <span
                      key={tag.label}
                      className={`product-tag product-tag--${tag.type}`}
                    >
                      {tag.label}
                    </span>
                  ))}
                </div>
                <button
                  className="product-card__quick-add"
                  onClick={() => onAddToCart(product)}
                  id={`quick-add-${product.id}`}
                >
                  + Add to Cart
                </button>
              </div>

              <div className="product-card__info">
                <h3 className="product-card__title">{product.name}</h3>
                <p className="product-card__desc">{product.desc}</p>
                <div className="product-card__pricing">
                  <span className="product-card__price">
                    ${product.price.toFixed(2)}
                  </span>
                  {product.oldPrice && (
                    <span className="product-card__price-old">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }} className="reveal">
          <a href="www.instagram.com/faamugs" className="btn-secondary" style={{ color: 'var(--color-dominant)', borderColor: 'var(--color-dominant)' }}>
            View All Mugs →
          </a>
        </div>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: How It Works
   ============================================= */

function HowItWorksSection() {
  const steps = [
    {
      number: '01',
      icon: '🎨',
      title: 'Pick Your Design',
      text: 'Browse our collections — Gamers, Anime, Superhero, Sigma, Memes, Quotes — or bring your own logo for a fully custom order.',
    },
    {
      number: '02',
      icon: '✏️',
      title: 'Customize It',
      text: "Choose your mug size, quantity, and finishes. We'll send a mockup in 48 hours. One round of revisions is free. GG.",
    },
    {
      number: '03',
      icon: '📦',
      title: 'We Ship It',
      text: 'Packed with love (and bubble wrap). Standard mugs ship in 3–5 days. Custom orders in 7–14 days. Track it live.',
    },
  ];

  return (
    <section className="hiw-section" id="how-it-works">
      <div className="container">
        <div className="hiw-section__header reveal">
          <span className="section-label">How It Works</span>
          <h2 className="hiw-section__title section-title">
            Three Steps to Mug Greatness
          </h2>
          <p style={{ color: 'rgba(26,26,46,0.65)', fontSize: '1rem', lineHeight: 1.7 }}>
            Ordering your perfect mug is literally easier than winning a 1v1.
          </p>
        </div>

        <div className="hiw-steps">
          {steps.map((step, i) => (
            <div
              className={`hiw-step reveal reveal-delay-${i + 1}`}
              key={step.number}
            >
              <div className="hiw-step__number">{step.number}</div>
              <div className="hiw-step__icon">{step.icon}</div>
              <h3 className="hiw-step__title">{step.title}</h3>
              <p className="hiw-step__text">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: Custom Business Section
   ============================================= */

function CustomSection() {
  const perks = [
    'Minimum order: 24 mugs',
    'Full-wrap sublimation printing',
    'Pantone color matching available',
    'Mockup in 48 hours',
    'Bulk discounts up to 25% off',
    'Ships globally with tracking',
  ];

  return (
    <section className="custom-section" id="custom">
      <div className="custom-section__bg-blob" />
      <div className="container">
        <div className="custom-section__inner">
          <div>
            <span className="section-label custom-section__label">
              For Businesses
            </span>
            <h2 className="custom-section__title">
              Your Brand. On Every Sip.
            </h2>
            <p className="custom-section__desc">
              Corporate gifting, team swag, client giveaways — we handle it all.
              Stop giving out pens. Give them a mug they&apos;ll actually use every day.
              That&apos;s brand recall you can&apos;t buy with a billboard.
            </p>

            <div className="custom-section__perks">
              {perks.map((perk) => (
                <div className="custom-section__perk" key={perk}>
                  <div className="custom-section__perk-icon">✓</div>
                  {perk}
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a
                href="https://www.instagram.com/faamugs"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
                id="get-custom-quote-btn"
              >
                Get Custom Quote →
              </a>
              <a
                href="https://www.instagram.com/faamugs"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light"
              >
                View B2B Catalog
              </a>
            </div>
          </div>

          <div className="custom-section__image reveal">
            <Image
              src="/mug-custom-business.png"
              alt="Custom business mug orders — FAAMUGS"
              width={600}
              height={450}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: Reviews
   ============================================= */

function ReviewsSection() {
  return (
    <section className="reviews-section" id="reviews">
      <div className="container">
        <div className="reviews-section__header reveal">
          <span className="section-label">Real Mugheads</span>
          <h2 className="reviews-section__title section-title">
            They Sipped. They Loved. They Came Back.
          </h2>
          <div className="reviews-section__rating">
            <div className="stars">★★★★★</div>
            <span className="reviews-section__rating-text">4.9 / 5</span>
            <span className="reviews-section__rating-count">from 2,400+ reviews</span>
          </div>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((review, i) => (
            <div
              className={`review-card reveal reveal-delay-${(i % 3) + 1}`}
              key={review.name}
            >
              <div className="review-card__stars">
                {'★'.repeat(review.stars)}
              </div>
              <p className="review-card__text">{review.text}</p>
              <div className="review-card__author">
                <div
                  className="review-card__avatar"
                  style={{ background: review.color }}
                >
                  {review.avatar}
                </div>
                <div>
                  <div className="review-card__author-name">{review.name}</div>
                  <div className="review-card__author-tag">{review.tag}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: FAQ
   ============================================= */

function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="faq-section" id="faq">
      <div className="container">
        <div className="faq-section__header reveal">
          <span className="section-label" style={{ color: 'var(--color-accent-teal)' }}>
            Got Questions?
          </span>
          <h2 className="faq-section__title">
            We&apos;ve Got Answers.
          </h2>
          <p className="faq-section__subtitle">
            No cap, no jargon. Just straight-up answers about your future favorite mug.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, i) => (
            <div
              className={`faq-item ${openIdx === i ? 'open' : ''}`}
              key={i}
              id={`faq-item-${i}`}
            >
              <button
                className="faq-question"
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                aria-expanded={openIdx === i}
              >
                {faq.q}
                <span className="faq-question__icon">+</span>
              </button>
              <div className="faq-answer">
                <div className="faq-answer__inner">{faq.a}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: Newsletter
   =============================================
   NOTE: The email form is UI-only (shows a
   success state client-side). To actually
   collect emails, wire the handleSubmit to
   Mailchimp, ConvertKit, or your own API.
   ============================================= */

function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  /* ⚠️  UI-only: no backend connected yet.
     To make real, POST to your email service API here. */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-section__bg">
        <div className="newsletter-section__bg-emoji">☕</div>
      </div>

      <div className="container newsletter-section__inner">
        {/* ── Left: copy + Instagram CTA ── */}
        <div className="newsletter-section__content reveal">
          <div className="newsletter-section__label">Stay in the Loop</div>
          <h2 className="newsletter-section__title">
            New drops. Exclusive deals. Gaming vibes.
          </h2>
          <p className="newsletter-section__desc">
            Join 8,000+ mugheads who get early access to new designs, flash
            sales, and mug puns they didn&apos;t know they needed.
          </p>

          {/* Instagram follow CTA — opens in new tab */}
          <a
            href="https://www.instagram.com/faamugs"
            target="_blank"
            rel="noopener noreferrer"
            className="newsletter-ig-cta"
            id="follow-instagram-btn"
            aria-label="Follow FAAMUGS on Instagram"
          >
            <span className="newsletter-ig-cta__icon">
              <InstagramIcon size={22} />
            </span>
            <span className="newsletter-ig-cta__text">
              <strong>Follow @faamugs on Instagram</strong>
              <span>First to know every new drop 🔥</span>
            </span>
            <span className="newsletter-ig-cta__arrow">↗</span>
          </a>
        </div>

        {/* ── Right: email form ── */}
        <div className="newsletter-section__right reveal">
          <form
            className="newsletter-section__form-wrap"
            onSubmit={handleSubmit}
            id="newsletter-form"
          >
            <p className="newsletter-form__label">
              Or drop your email for exclusive deals:
            </p>

            {submitted ? (
              <div className="newsletter-success">
                🎉 You&apos;re in! Check your inbox for a welcome gift.
              </div>
            ) : (
              <div className="newsletter-input-row">
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  id="newsletter-email"
                />
                <button
                  type="submit"
                  className="newsletter-btn"
                  id="newsletter-submit"
                >
                  Subscribe ☕
                </button>
              </div>
            )}

            <p className="newsletter-disclaimer">
              No spam. Unsubscribe anytime. We&apos;re not that type of brand.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

/* =============================================
   COMPONENT: Footer
   ============================================= */

function Footer() {
  const cols = [
    {
      title: 'Shop',
      links: ['All Mugs', 'Gamer Edition', 'Custom Orders', 'New Arrivals', 'Sale'],
    },
    {
      title: 'Collections',
      links: [
        'For Gamers',
        'Anime',
        "Superhero's",
        'Sigma',
        'Memes',
        'Quotes',
        'Custom',
      ],
    },
    {
      title: 'Support',
      links: ['FAQ', 'Contact Us'],
    },
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__main">
          {/* Brand */}
          <div className="footer__brand">
            <div className="footer__logo">
              <Image
                src="/FAAMUGS-text.png"
                alt="FAAMUGS Logo"
                width={64}
                height={64}
                style={{ objectFit: 'cover', borderRadius: '50%', border: '2px solid white' }}
              />
              <span className="footer__logo-text">
                FAA<span>MUGS</span>
              </span>
            </div>
            <p className="footer__tagline">
              Bold mugs for bold people. Gamer Edition &amp; Custom Business orders.
              Because your desk deserves better than a plain white mug.
            </p>

            {/* Instagram only */}
            <div className="footer__socials">
              <a
                href="https://www.instagram.com/faamugs"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn social-btn--instagram"
                aria-label="Follow FAAMUGS on Instagram"
              >
                <InstagramIcon size={18} />
              </a>
            </div>
          </div>

          {/* Link Columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <div className="footer__col-title">{col.title}</div>
              <div className="footer__col-links">
                {col.links.map((link) =>
                  link === 'Contact Us' ? (
                    <a
                      key={link}
                      href="https://www.instagram.com/faamugs"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="footer__col-link footer__col-link--ig"
                    >
                      <InstagramIcon size={13} />
                      Contact Us on Instagram
                    </a>
                  ) : (
                    <a key={link} href="#" className="footer__col-link">
                      {link}
                    </a>
                  )
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} FAAMUGS. All rights reserved. Sip responsibly.
          </p>
          {/* <div className="footer__payment-icons">
            {['VISA', 'MC', 'AMEX', 'PayPal', 'UPI'].map((p) => (
              <span key={p} className="payment-icon">{p}</span>
            ))}
          </div> */}
        </div>
      </div>
    </footer>
  );
}

/* =============================================
   COMPONENT: Cart Drawer
   ============================================= */

function CartDrawer({
  open,
  onClose,
  items,
  onUpdateQty,
}: {
  open: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: number, delta: number) => void;
}) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <>
      <div className={`cart-overlay ${open ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-drawer ${open ? 'open' : ''}`} id="cart-drawer">
        <div className="cart-drawer__header">
          <span className="cart-drawer__title">
            Your Cart{items.length > 0 && ` (${items.reduce((s, i) => s + i.qty, 0)})`}
          </span>
          <button className="cart-drawer__close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty__icon">☕</div>
              <div className="cart-empty__text">Your cart is empty</div>
              <div className="cart-empty__sub">Add a mug. You deserve it.</div>
              <button onClick={onClose} className="btn-primary" style={{ marginTop: '16px' }}>
                Browse Mugs
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item__image">
                  <Image src={item.image} alt={item.name} width={72} height={72} style={{ objectFit: 'cover' }} />
                </div>
                <div className="cart-item__info">
                  <div className="cart-item__name">{item.name}</div>
                  <div className="cart-item__price">${(item.price * item.qty).toFixed(2)}</div>
                  <div className="cart-item__qty">
                    <button className="qty-btn" onClick={() => onUpdateQty(item.id, -1)}>−</button>
                    <span className="qty-value">{item.qty}</span>
                    <button className="qty-btn" onClick={() => onUpdateQty(item.id, 1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-subtotal">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button className="cart-checkout-btn" id="checkout-btn">
              Checkout — ${subtotal.toFixed(2)} →
            </button>
          </div>
        )}
      </div>
    </>
  );
}

/* =============================================
   COMPONENT: Search Overlay
   ============================================= */

function SearchOverlay({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const filtered = query.length > 1
    ? PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.desc.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div
      className={`search-overlay ${open ? 'open' : ''}`}
      id="search-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="search-box">
        <div className="search-input-wrap">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ flexShrink: 0, color: 'var(--color-accent-blue)' }}>
            <circle cx="11" cy="11" r="7" /><line x1="16.5" y1="16.5" x2="22" y2="22" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search mugs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            id="search-input"
          />
          <button onClick={onClose} style={{ color: 'rgba(26,26,46,0.4)', fontSize: '1.2rem' }}>✕</button>
        </div>

        {filtered.length > 0 && (
          <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filtered.map((product) => (
              <div key={product.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0', cursor: 'pointer' }}>
                <div style={{ width: 48, height: 48, borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                  <Image src={product.image} alt={product.name} width={48} height={48} style={{ objectFit: 'cover' }} />
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-dark)' }}>{product.name}</div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--color-accent-red)', fontWeight: 700 }}>${product.price.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {query.length > 1 && filtered.length === 0 && (
          <div style={{ marginTop: '16px', color: 'rgba(26,26,46,0.5)', fontSize: '0.9rem', textAlign: 'center' }}>
            No mugs found for &quot;{query}&quot; — yet 👀
          </div>
        )}
      </div>
    </div>
  );
}

/* =============================================
   ROOT PAGE
   ============================================= */

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  /* Lenis Smooth Scroll */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  /* Scroll-reveal */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Close overlays on Escape */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  const addToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [
        ...prev,
        { id: product.id, name: product.name, price: product.price, qty: 1, image: product.image },
      ];
    });
    setCartOpen(true);
  };

  const updateQty = (id: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  };

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);

  return (
    <>
      <AnnouncementBar />
      <Navigation
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        onSearchOpen={() => setSearchOpen(true)}
      />

      <main>
        <Hero />
        <FeaturesStrip />
        <FeaturesSection />
        <ProductsSection onAddToCart={addToCart} />
        <HowItWorksSection />
        <CustomSection />
        <ReviewsSection />
        <FaqSection />
        <NewsletterSection />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={updateQty}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  );
}
