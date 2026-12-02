import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import "../styles/demos/aura.css";

const products = [
  {
    id: 1,
    name: "The Sienna Blazer",
    category: "Outerwear",
    price: 8490,
    color: "Sand",
    fabric: "100% Structured Wool-Silk Twill",
    note: "Relaxed architectural shoulder with horn button closure.",
    className: "product-sienna",
  },
  {
    id: 2,
    name: "Luna Silk Dress",
    category: "Dresses",
    price: 6990,
    color: "Espresso",
    fabric: "Bias-Cut Mulberry Silk Charmeuse",
    note: "Fluid drape engineered for effortless evening movement.",
    className: "product-luna",
  },
  {
    id: 3,
    name: "Noa Tailored Trouser",
    category: "Essentials",
    price: 4290,
    color: "Ivory",
    fabric: "Breathable Linen-Cotton Gabardine",
    note: "High-waisted double pleat with wide tailored leg.",
    className: "product-noa",
  },
  {
    id: 4,
    name: "Mira Knit Top",
    category: "Essentials",
    price: 3490,
    color: "Oat",
    fabric: "Fine-Gauge Merino Rib Knit",
    note: "Sculpted neckline with soft second-skin comfort.",
    className: "product-mira",
  },
  {
    id: 5,
    name: "Elara Evening Dress",
    category: "Dresses",
    price: 7890,
    color: "Midnight",
    fabric: "Matte Crepe & Satin Trim",
    note: "Clean column silhouette with subtle back slit.",
    className: "product-elara",
  },
  {
    id: 6,
    name: "Arden Long Coat",
    category: "Outerwear",
    price: 9990,
    color: "Cocoa",
    fabric: "Double-Faced Brushed Cashmere Blend",
    note: "Full-length belted silhouette with deep welt pockets.",
    className: "product-arden",
  },
];

const categories = ["All", "Dresses", "Outerwear", "Essentials"];

function AuraDemo({ onBack }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [zoomProduct, setZoomProduct] = useState(null);
  const [zoomScale, setZoomScale] = useState(1);
  const [checkoutDone, setCheckoutDone] = useState(false);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((product) => product.category === activeCategory);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product) {
    setCheckoutDone(false);
    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });

    setCartOpen(true);
  }

  function changeQuantity(id, amount) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function handleConceptCheckout() {
    setCheckoutDone(true);
    setCart([]);
  }

  return (
    <motion.div
      className="aura-demo-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <button className="back-portfolio" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Shwara VWeb
      </button>

      {/* NAVBAR */}
      <nav className="aura-navbar">
        <div className="aura-brand">AURA</div>

        <div className="aura-navlinks">
          <a href="#aura-new">New In</a>
          <a href="#aura-shop">Shop</a>
          <a href="#aura-story">Our Story</a>
        </div>

        <button
          className="aura-bag"
          onClick={() => {
            setCheckoutDone(false);
            setCartOpen(true);
          }}
        >
          <ShoppingBag size={19} />
          Bag
          {cartCount > 0 && <span className="bag-count">{cartCount}</span>}
        </button>
      </nav>

      {/* HERO */}
      <section className="aura-hero">
        <motion.div
          className="aura-hero-content"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>NEW COLLECTION · 2026</span>

          <h1>
            Quiet
            <em> Luxury.</em>
          </h1>

          <p>
            Timeless silhouettes designed for modern life. Discover AURA&apos;s
            latest concept collection.
          </p>

          <a href="#aura-shop">Explore Collection ↓</a>
        </motion.div>

        <motion.div
          className="aura-fashion-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="aura-fashion-card">
            <span>AURA</span>
            <div className="fashion-shape"></div>
            <small>ESSENTIALS / 26</small>
          </div>
        </motion.div>
      </section>

      {/* INTRO */}
      <section className="aura-intro" id="aura-new">
        <span>01 / NEW ARRIVALS</span>

        <h2>
          Designed to be worn.
          <br />
          Made to be remembered.
        </h2>
      </section>

      {/* SHOP */}
      <section className="aura-shop-section" id="aura-shop">
        <div className="aura-shop-header">
          <div>
            <span>THE COLLECTION ({filteredProducts.length})</span>
            <h2>New Arrivals</h2>
          </div>

          <p>
            A study in understated forms, soft structure and effortless everyday
            dressing.
          </p>
        </div>

        {/* FILTERS */}
        <div className="aura-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}
        <motion.div layout className="aura-products-grid">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.article
                layout
                key={product.id}
                className="aura-product"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
              >
                <div className={`aura-product-image ${product.className}`}>
                  <span className="product-category-label">
                    {product.category}
                  </span>

                  <button
                    type="button"
                    aria-label={`Inspect ${product.name}`}
                    onClick={() => {
                      setZoomScale(1);
                      setZoomProduct(product);
                    }}
                    style={{
                      position: "absolute",
                      top: "18px",
                      right: "18px",
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      border: "1px solid rgba(26,24,21,0.18)",
                      background: "rgba(255,255,255,0.85)",
                      color: "#1a1815",
                      display: "grid",
                      placeItems: "center",
                      cursor: "pointer",
                      zIndex: 2,
                    }}
                  >
                    <ZoomIn size={16} />
                  </button>

                  <div
                    className="garment"
                    onClick={() => {
                      setZoomScale(1);
                      setZoomProduct(product);
                    }}
                    style={{ cursor: "zoom-in" }}
                  >
                    <div className="garment-neck"></div>
                  </div>

                  <button
                    className="quick-add"
                    onClick={() => addToCart(product)}
                  >
                    Quick Add
                    <Plus size={16} />
                  </button>
                </div>

                <div className="aura-product-details">
                  <div>
                    <h3>{product.name}</h3>
                    <span>{product.color}</span>
                  </div>

                  <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* BRAND STORY */}
      <section className="aura-story" id="aura-story">
        <motion.div
          className="aura-story-number"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          02
        </motion.div>

        <motion.div
          className="aura-story-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span>OUR PHILOSOPHY</span>

          <h2>
            Less noise.
            <br />
            More <em>meaning.</em>
          </h2>

          <p>
            AURA is a fictional fashion concept exploring timeless design,
            considered details and a quieter approach to modern luxury.
          </p>

          <a
            href="#aura-shop"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "24px",
              padding: "13px 24px",
              borderRadius: "999px",
              background: "#1a1815",
              color: "#f2eee7",
              fontSize: "14px",
            }}
          >
            Browse the Lookbook
            <ArrowRight size={17} />
          </a>
        </motion.div>
      </section>

      {/* FOOTER */}
      <footer className="aura-footer">
        <div className="aura-footer-brand">AURA</div>
        <p>A self-initiated concept project created by Shwara VWeb.</p>
        <span>© 2026 AURA CONCEPT</span>
      </footer>

      {/* INTERACTIVE PRODUCT ZOOM MODAL */}
      <AnimatePresence>
        {zoomProduct && (
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomProduct(null)}
            style={{ display: "grid", placeItems: "center", padding: "20px" }}
          >
            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              style={{
                width: "min(100%, 760px)",
                background: "#f2eee7",
                color: "#1a1815",
                borderRadius: "22px",
                overflow: "hidden",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                position: "relative",
              }}
            >
              <button
                onClick={() => setZoomProduct(null)}
                aria-label="Close product zoom"
                style={{
                  position: "absolute",
                  top: "14px",
                  right: "14px",
                  zIndex: 4,
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(26,24,21,0.16)",
                  background: "#fff",
                  cursor: "pointer",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <X size={18} />
              </button>

              <div
                className={`aura-product-image ${zoomProduct.className}`}
                style={{
                  height: "380px",
                  overflow: "hidden",
                  cursor: zoomScale > 1 ? "zoom-out" : "zoom-in",
                }}
                onClick={() => setZoomScale((s) => (s === 1 ? 1.45 : 1))}
              >
                <div
                  className="garment"
                  style={{
                    transform: `scale(${zoomScale})`,
                    transition: "transform 0.35s ease",
                  }}
                >
                  <div className="garment-neck"></div>
                </div>
                <span
                  style={{
                    position: "absolute",
                    bottom: "14px",
                    left: "16px",
                    fontSize: "11px",
                    background: "rgba(255,255,255,0.85)",
                    padding: "4px 10px",
                    borderRadius: "999px",
                  }}
                >
                  Click garment to {zoomScale > 1 ? "reset zoom" : "zoom 1.45×"}
                </span>
              </div>

              <div
                style={{
                  padding: "34px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "18px",
                }}
              >
                <div>
                  <span style={{ fontSize: "11px", letterSpacing: "2px", color: "#7a7066" }}>
                    {zoomProduct.category.toUpperCase()} · {zoomProduct.color.toUpperCase()}
                  </span>
                  <h2
                    style={{
                      fontFamily: "Georgia, serif",
                      fontSize: "30px",
                      marginTop: "8px",
                    }}
                  >
                    {zoomProduct.name}
                  </h2>
                  <strong style={{ display: "block", marginTop: "8px", fontSize: "19px" }}>
                    ₹{zoomProduct.price.toLocaleString("en-IN")}
                  </strong>
                  <p style={{ marginTop: "14px", fontSize: "14px", lineHeight: 1.7, color: "#4d463e" }}>
                    {zoomProduct.note}
                  </p>
                  <p style={{ marginTop: "10px", fontSize: "12.5px", color: "#7a7066" }}>
                    <Sparkles size={13} style={{ verticalAlign: "middle", marginRight: "6px" }} />
                    {zoomProduct.fabric}
                  </p>
                </div>

                <button
                  type="button"
                  className="checkout-button"
                  onClick={() => {
                    addToCart(zoomProduct);
                    setZoomProduct(null);
                  }}
                >
                  Add to Bag — ₹{zoomProduct.price.toLocaleString("en-IN")}
                  <Plus size={17} />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CART */}
      <AnimatePresence>
        {cartOpen && (
          <>
            <motion.div
              className="cart-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
            />

            <motion.aside
              className="aura-cart"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 250, damping: 28 }}
            >
              <div className="cart-header">
                <div>
                  <span>YOUR SELECTION</span>
                  <h2>Shopping Bag ({cartCount})</h2>
                </div>

                <button
                  onClick={() => setCartOpen(false)}
                  aria-label="Close shopping bag"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="cart-items">
                {checkoutDone ? (
                  <div className="empty-cart">
                    <Check size={36} />
                    <h3>Demo Checkout Complete</h3>
                    <p>
                      This is a demonstration e-commerce flow built by Shwara
                      VWeb. No real order or payment has been processed.
                    </p>
                    <button onClick={() => setCartOpen(false)}>
                      Continue Exploring
                    </button>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="empty-cart">
                    <ShoppingBag size={35} />
                    <h3>Your bag is empty.</h3>
                    <p>
                      Discover the AURA collection and add something you love.
                    </p>
                    <button onClick={() => setCartOpen(false)}>
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div className="cart-item" key={item.id}>
                      <div className={`cart-item-image ${item.className}`}>
                        <div className="mini-garment"></div>
                      </div>

                      <div className="cart-item-info">
                        <div>
                          <h3>{item.name}</h3>
                          <span>{item.color}</span>
                        </div>

                        <strong>
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </strong>

                        <div className="quantity-control">
                          <button
                            onClick={() => changeQuantity(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => changeQuantity(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && !checkoutDone && (
                <div className="cart-footer">
                  <div className="cart-subtotal">
                    <span>Subtotal</span>
                    <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
                  </div>

                  <p>Taxes and shipping calculated at demonstration checkout.</p>

                  <button
                    className="checkout-button"
                    onClick={handleConceptCheckout}
                  >
                    Concept Checkout (Demo)
                    <ArrowRight size={18} />
                  </button>

                  <small>Demo only — no real payment will be processed.</small>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default AuraDemo;
