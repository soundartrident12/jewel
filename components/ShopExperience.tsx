"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, X, Minus, Plus, ArrowUp, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { categories, products, type Product } from "@/lib/products";

export type Variant = "royal" | "modern" | "pastel";

type CartItem = Product & { quantity: number };

const variantData = {
  royal: {
    title: "A Legacy of Elegance, Crafted for You",
    description: "Discover timeless bridal jewellery inspired by India's rich traditions and the beauty of celebration.",
    primary: "Explore Collections",
    secondary: "Discover Bridal Jewellery",
    hero: "/images/royal-hero.jpg",
    css: "royal"
  },
  modern: {
    title: "Timeless Jewellery. Modern Expression.",
    description: "Explore distinctive jewellery designed to complement your individuality and celebrate every occasion.",
    primary: "Shop New Arrivals",
    secondary: "View Collections",
    hero: "/images/modern-hero.jpg",
    css: "modern"
  },
  pastel: {
    title: "Elegance in Every Bloom",
    description: "Discover timeless jewellery inspired by nature, crafted to celebrate your most beautiful moments.",
    primary: "Explore Collections",
    secondary: "Shop Bridal Jewellery",
    hero: "/images/pastel-hero.jpg",
    css: "pastel"
  }
};

export default function ShopExperience({ variant }: { variant: Variant }) {
  const data = variantData[variant];
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [quickView, setQuickView] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [email, setEmail] = useState("");
  const [emailState, setEmailState] = useState("");

  useEffect(() => {
    try {
      setCart(JSON.parse(localStorage.getItem("dulhan-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("dulhan-wishlist") || "[]"));
    } catch { /* Ignore malformed local state. */ }
  }, []);

  useEffect(() => {
    localStorage.setItem("dulhan-cart", JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    localStorage.setItem("dulhan-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToCart = (product: Product) => {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      return found
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
  };
  const toggleWishlist = (id: number) => setWishlist((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const filtered = products.filter((item) => `${item.name} ${item.category}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className={`site ${data.css}`}>
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="announcement"><span>Worldwide delivery</span><span>Verified Dulhan Jewels collection</span></div>
      <header className="header">
        <button className="icon-btn mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu /></button>
        <Link className="brand" href="/" aria-label="Dulhan Jewels selection page">
          <Image src="/images/dulhan-logo.png" alt="Dulhan Jewels" width={210} height={74} priority />
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <Link href="/">Home</Link><Link href="#new">New Arrivals</Link>
          <Link href="#categories">Necklaces</Link><Link href="#categories">Earrings</Link>
          <Link href="#collections">Collections <ChevronDown size={13} /></Link>
        </nav>
        <div className="actions">
          <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}><Search /></button>
          <button className="icon-btn wishlist-header" aria-label={`${wishlist.length} wishlist items`}><Heart /><span>{wishlist.length}</span></button>
          <button className="icon-btn" aria-label={`Cart with ${cartCount} items`} onClick={() => setCartOpen(true)}><ShoppingBag /><span>{cartCount}</span></button>
        </div>
      </header>

      <button className="back-selector" onClick={() => history.back()} aria-label="Back to design selection">← All variants</button>

      <section className="hero" id="content">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          {variant === "pastel" && <span className="decorative">Naturally radiant</span>}
          <h1>{data.title}</h1>
          <p>{data.description}</p>
          <div className="hero-actions"><a className="button primary" href="#categories">{data.primary}</a><a className="button secondary" href="#bridal">{data.secondary}</a></div>
        </motion.div>
        <motion.div className="hero-media" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }}>
          <Image src={data.hero} alt="Premium Dulhan Jewels bridal jewellery" fill priority sizes="(max-width: 768px) 100vw, 60vw" />
          {variant === "pastel" && <><span className="botanical leaf-one" /><span className="botanical leaf-two" /></>}
        </motion.div>
      </section>

      <section className="section categories" id="categories">
        <div className="section-heading"><div><span>Curated for you</span><h2>Shop by Category</h2></div><a href="#new">View all</a></div>
        <div className="category-grid">
          {categories.map(([name, image], index) => (
            <motion.a className="category-card" href="#new" key={name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}>
              <div className="category-image"><Image src={image} alt={name} fill sizes="(max-width: 600px) 50vw, 16vw" /></div><h3>{name}</h3>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="section collections" id="collections">
        <div className="section-heading"><div><span>House signatures</span><h2>Signature Collections</h2></div></div>
        <div className="collection-grid">
          {[
            ["Jadau Kundan Jewellery", "https://dulhanjewels.com/cdn/shop/files/Screenshot_2026-05-13_204954.png?v=1778686054&width=900"],
            ["Victorian Jewellery", "https://dulhanjewels.com/cdn/shop/files/Jadau_Kundan_Bridal_Jewelry_Banner.png?v=1797065146&width=900"],
            ["Polki Jewellery", "https://dulhanjewels.com/cdn/shop/files/6118363741779858624.jpg?v=1797065653&width=900"]
          ].map(([name, image]) => <a className="collection-card" href="#new" key={name}><Image src={image} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" /><div><h3>{name}</h3><span>Explore collection →</span></div></a>)}
        </div>
      </section>

      <section className="section products-section" id="new">
        <div className="section-heading"><div><span>Just arrived</span><h2>New Arrivals</h2></div><a href="#new">View collection</a></div>
        <div className="product-grid">
          {products.slice(0, 4).map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <Image src={product.image} alt={product.name} fill sizes="(max-width: 600px) 50vw, 25vw" />
                <button className={`wishlist ${wishlist.includes(product.id) ? "active" : ""}`} aria-label="Toggle wishlist" onClick={() => toggleWishlist(product.id)}><Heart fill={wishlist.includes(product.id) ? "currentColor" : "none"} /></button>
                <button className="quick-view" onClick={() => setQuickView(product)}>Quick View</button>
              </div>
              <div className="product-info"><span>{product.category}</span><h3>{product.name}</h3><div className="price"><strong>Rs. {product.price.toLocaleString("en-IN")}</strong>{product.compareAt && <del>Rs. {product.compareAt.toLocaleString("en-IN")}</del>}</div><button className="add-button" onClick={() => addToCart(product)}>Add to Cart</button></div>
            </article>
          ))}
        </div>
      </section>

      <section className="bridal" id="bridal">
        <div className="bridal-image"><Image src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?auto=format&fit=crop&w=1400&q=88" alt="Bridal jewellery styling" fill sizes="(max-width: 768px) 100vw, 55vw" /></div>
        <div className="bridal-copy"><span>The bridal edit</span><h2>For the moments you will remember forever</h2><p>Layer heritage-inspired kundan, polki and pearl pieces for a celebration look that feels entirely your own.</p><a className="button primary" href="#new">Explore Bridal Collection</a></div>
      </section>

      <section className="section occasions">
        <div className="section-heading"><div><span>Styled for every celebration</span><h2>Shop by Occasion</h2></div></div>
        <div className="occasion-grid">{["Wedding", "Engagement", "Reception", "Festive Wear"].map((name, i) => <a href="#new" key={name}><span>0{i + 1}</span><h3>{name}</h3><b>Explore →</b></a>)}</div>
      </section>

      <section className="story">
        <div><span>Our story</span><h2>Jewellery shaped by heritage</h2></div>
        <p>Dulhan Jewels celebrates Indian craftsmanship through jewellery inspired by traditional techniques and the beauty of modern dressing.</p>
      </section>

      <section className="newsletter">
        <div><span>Private notes from the house</span><h2>Join the Dulhan list</h2></div>
        <form onSubmit={(event) => { event.preventDefault(); setEmailState(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "You have entered your email in this prototype; no subscription was sent." : "Please enter a valid email address."); }}>
          <label className="sr-only" htmlFor="email">Email address</label>
          <input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" required />
          <button type="submit">Subscribe</button>
        </form>
        {emailState && <p role="status">{emailState}</p>}
      </section>

      <footer className="footer">
        <div className="footer-brand"><Image src="/images/dulhan-logo.png" alt="Dulhan Jewels" width={180} height={64} /><p>Traditional craftsmanship for modern celebrations.</p></div>
        <div><h3>Shop</h3><a href="#categories">Necklaces</a><a href="#categories">Earrings</a><a href="#collections">Collections</a></div>
        <div><h3>Information</h3><a href="#">Shipping policy</a><a href="#">Returns</a><a href="#">Privacy</a></div>
        <div><h3>Contact</h3><a href="https://dulhanjewels.com">dulhanjewels.com</a><span>© 2026 Dulhan Jewels</span></div>
      </footer>

      {menuOpen && <div className="drawer-overlay" onMouseDown={(event) => event.target === event.currentTarget && setMenuOpen(false)}><aside className="menu-drawer"><button className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu"><X /></button><Link href="/">Home</Link><Link href="#new">New Arrivals</Link><Link href="#categories">Jewellery</Link><Link href="#collections">Collections</Link></aside></div>}
      {cartOpen && <div className="drawer-overlay" onMouseDown={(event) => event.target === event.currentTarget && setCartOpen(false)}><aside className="cart-drawer"><div className="drawer-head"><h2>Your Cart</h2><button className="icon-btn" onClick={() => setCartOpen(false)} aria-label="Close cart"><X /></button></div>{cart.length === 0 ? <p>Your cart is empty.</p> : cart.map((item) => <div className="cart-item" key={item.id}><Image src={item.image} alt="" width={82} height={82} /><div><h3>{item.name}</h3><strong>Rs. {item.price.toLocaleString("en-IN")}</strong><div className="quantity"><button onClick={() => setCart((current) => current.map((row) => row.id === item.id ? { ...row, quantity: Math.max(1, row.quantity - 1) } : row))}><Minus /></button><span>{item.quantity}</span><button onClick={() => setCart((current) => current.map((row) => row.id === item.id ? { ...row, quantity: row.quantity + 1 } : row))}><Plus /></button></div></div><button className="remove" onClick={() => setCart((current) => current.filter((row) => row.id !== item.id))}>Remove</button></div>)}<div className="cart-total"><span>Subtotal</span><strong>Rs. {cartTotal.toLocaleString("en-IN")}</strong></div><p className="prototype-note">Prototype only — checkout is not enabled.</p></aside></div>}
      {searchOpen && <div className="search-overlay"><div className="search-box"><button className="icon-btn" onClick={() => setSearchOpen(false)} aria-label="Close search"><X /></button><label htmlFor="search">Search jewellery</label><input id="search" autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search necklaces, earrings..." /><div className="search-results">{filtered.map((item) => <button key={item.id} onClick={() => { setQuickView(item); setSearchOpen(false); }}><Image src={item.image} alt="" width={54} height={54} /><span>{item.name}</span></button>)}</div></div></div>}
      {quickView && <div className="drawer-overlay" onMouseDown={(event) => event.target === event.currentTarget && setQuickView(null)}><aside className="quick-modal"><button className="icon-btn close" onClick={() => setQuickView(null)} aria-label="Close quick view"><X /></button><Image src={quickView.image} alt={quickView.name} width={520} height={520} /><div><span>{quickView.category}</span><h2>{quickView.name}</h2><strong>Rs. {quickView.price.toLocaleString("en-IN")}</strong><button className="button primary" onClick={() => addToCart(quickView)}>Add to Cart</button></div></aside></div>}
      <button className="back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><ArrowUp /></button>
    </main>
  );
}
