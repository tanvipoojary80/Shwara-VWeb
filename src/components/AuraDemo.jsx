import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from "lucide-react";

const products = [
  {
    id: 1,
    name: "The Sienna Blazer",
    category: "Outerwear",
    price: 8490,
    color: "Sand",
    className: "product-sienna",
  },
  {
    id: 2,
    name: "Luna Silk Dress",
    category: "Dresses",
    price: 6990,
    color: "Espresso",
    className: "product-luna",
  },
  {
    id: 3,
    name: "Noa Tailored Trouser",
    category: "Essentials",
    price: 4290,
    color: "Ivory",
    className: "product-noa",
  },
  {
    id: 4,
    name: "Mira Knit Top",
    category: "Essentials",
    price: 3490,
    color: "Oat",
    className: "product-mira",
  },
  {
    id: 5,
    name: "Elara Evening Dress",
    category: "Dresses",
    price: 7890,
    color: "Midnight",
    className: "product-elara",
  },
  {
    id: 6,
    name: "Arden Long Coat",
    category: "Outerwear",
    price: 9990,
    color: "Cocoa",
    className: "product-arden",
  },
];

const categories = ["All", "Dresses", "Outerwear", "Essentials"];

function AuraDemo({ onBack }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === activeCategory
        );

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product) {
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
            ? {
                ...item,
                quantity: item.quantity + amount,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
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
          onClick={() => setCartOpen(true)}
        >
          <ShoppingBag size={19} />

          Bag

          {cartCount > 0 && (
            <span className="bag-count">{cartCount}</span>
          )}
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
            Timeless silhouettes designed for modern life.
            Discover AURA's latest concept collection.
          </p>

          <a href="#aura-shop">
            Explore Collection ↓
          </a>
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
            <span>THE COLLECTION</span>
            <h2>New Arrivals</h2>
          </div>

          <p>
            A study in understated forms, soft structure
            and effortless everyday dressing.
          </p>
        </div>

        {/* FILTERS */}

        <div className="aura-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCTS */}

        <motion.div
          layout
          className="aura-products-grid"
        >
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

                <div
                  className={`aura-product-image ${product.className}`}
                >
                  <span className="product-category-label">
                    {product.category}
                  </span>

                  <div className="garment">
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

                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>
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
            AURA is a fictional fashion concept exploring
            timeless design, considered details and a quieter
            approach to modern luxury.
          </p>

          <button>
            Discover the story
            <ArrowRight size={17} />
          </button>
        </motion.div>

      </section>

      {/* FOOTER */}

      <footer className="aura-footer">

        <div className="aura-footer-brand">
          AURA
        </div>

        <p>
          A self-initiated concept project created by
          Shwara VWeb.
        </p>

        <span>© 2026 AURA CONCEPT</span>

      </footer>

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
              transition={{
                type: "spring",
                stiffness: 250,
                damping: 28,
              }}
            >
              <div className="cart-header">

                <div>
                  <span>YOUR SELECTION</span>
                  <h2>
                    Shopping Bag ({cartCount})
                  </h2>
                </div>

                <button
                  onClick={() => setCartOpen(false)}
                  aria-label="Close shopping bag"
                >
                  <X size={22} />
                </button>

              </div>

              <div className="cart-items">

                {cart.length === 0 ? (

                  <div className="empty-cart">
                    <ShoppingBag size={35} />

                    <h3>Your bag is empty.</h3>

                    <p>
                      Discover the AURA collection and add
                      something you love.
                    </p>

                    <button
                      onClick={() => setCartOpen(false)}
                    >
                      Continue Shopping
                    </button>
                  </div>

                ) : (

                  cart.map((item) => (
                    <div
                      className="cart-item"
                      key={item.id}
                    >

                      <div
                        className={`cart-item-image ${item.className}`}
                      >
                        <div className="mini-garment"></div>
                      </div>

                      <div className="cart-item-info">

                        <div>
                          <h3>{item.name}</h3>
                          <span>{item.color}</span>
                        </div>

                        <strong>
                          ₹
                          {(
                            item.price * item.quantity
                          ).toLocaleString("en-IN")}
                        </strong>

                        <div className="quantity-control">

                          <button
                            onClick={() =>
                              changeQuantity(item.id, -1)
                            }
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() =>
                              changeQuantity(item.id, 1)
                            }
                          >
                            <Plus size={13} />
                          </button>

                        </div>

                      </div>

                    </div>
                  ))

                )}

              </div>

              {cart.length > 0 && (

                <div className="cart-footer">

                  <div className="cart-subtotal">
                    <span>Subtotal</span>

                    <strong>
                      ₹{subtotal.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <p>
                    Taxes and shipping calculated at checkout.
                  </p>

                  <button className="checkout-button">
                    Concept Checkout
                    <ArrowRight size={18} />
                  </button>

                  <small>
                    Demo only — no payment will be processed.
                  </small>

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