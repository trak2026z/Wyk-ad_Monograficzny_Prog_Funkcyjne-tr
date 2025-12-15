import React, { useState, useEffect } from "react";
import "./index.css";

const Header = ({ cartCount, userBalance, toggleCart, goHome }) => (
  <nav className="navbar">
    <div className="logo" onClick={goHome}>
      ⚡ ElektroFunkcja
    </div>
    <div className="nav-right">
      <span className="balance-badge">Saldo: {userBalance} PLN</span>
      <button className="cart-toggle" onClick={toggleCart}>
        🛒 Koszyk{" "}
        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
      </button>
    </div>
  </nav>
);

const CategoryFilters = ({ activeCategory, onFilter }) => {
  const categories = ["", "Laptopy", "Audio", "Akcesoria", "Monitory"];
  return (
    <div className="filters-section">
      <h3 className="filters-title">Wybierz kategorię</h3>
      <div className="filter-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => onFilter(cat)}
          >
            {cat === "" ? "Wszystkie" : cat}
          </button>
        ))}
      </div>
    </div>
  );
};

const ProductCard = ({ product, onAddToCart }) => (
  <div className="product-card">
    <div className="card-image-wrapper">
      <img src={product.image} alt={product.name} className="product-img" />
    </div>
    <div className="card-content">
      <div className="category-tag">{product.category}</div>
      <h3 className="product-title">{product.name}</h3>
      <div className="product-footer">
        <span className="price">{product.price} PLN</span>
        <button className="buy-btn" onClick={() => onAddToCart(product)}>
          + Do koszyka
        </button>
      </div>
    </div>
  </div>
);

const CartSidebar = ({
  isOpen,
  onClose,
  cartItems,
  onRemove,
  onProceedToCheckout,
}) => {
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className={`cart-sidebar ${isOpen ? "open" : ""}`}>
      <div className="cart-header">
        <h2>Twój Koszyk</h2>
        <button className="close-cart" onClick={onClose}>
          &times;
        </button>
      </div>
      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p
            style={{ textAlign: "center", marginTop: "2rem", color: "#94a3b8" }}
          >
            Pusto...
          </p>
        ) : (
          cartItems.map((item) => (
            <div key={item.cartId} className="cart-item">
              <div className="cart-item-info">
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-price">{item.price} PLN</span>
              </div>
              <button
                className="remove-btn"
                onClick={() => onRemove(item.cartId)}
              >
                🗑️
              </button>
            </div>
          ))
        )}
      </div>
      <div className="cart-footer">
        <div className="cart-total">
          <span>Razem:</span>
          <span>{total} PLN</span>
        </div>
        <button
          className="checkout-btn"
          disabled={cartItems.length === 0}
          onClick={onProceedToCheckout}
        >
          Przejdź do dostawy &rarr;
        </button>
      </div>
    </div>
  );
};

const CheckoutView = ({ cartItems, onConfirmOrder, onCancel }) => {
  const total = cartItems.reduce((acc, item) => acc + item.price, 0);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    zip: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onConfirmOrder(formData);
  };

  return (
    <div className="checkout-container">
      <h1 style={{ marginBottom: "2rem" }}>Finalizacja Zamówienia</h1>
      <div className="checkout-grid">
        {/* Lewa kolumna: Formularz */}
        <form className="checkout-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Imię</label>
            <input
              name="firstName"
              required
              placeholder="Jan"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Nazwisko</label>
            <input
              name="lastName"
              required
              placeholder="Kowalski"
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <label>Ulica i numer</label>
            <input
              name="address"
              required
              placeholder="ul. Programistów 42"
              onChange={handleChange}
            />
          </div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <div className="form-group" style={{ flex: 1 }}>
              <label>Kod pocztowy</label>
              <input
                name="zip"
                required
                placeholder="00-000"
                onChange={handleChange}
              />
            </div>
            <div className="form-group" style={{ flex: 2 }}>
              <label>Miasto</label>
              <input
                name="city"
                required
                placeholder="Warszawa"
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="action-buttons">
            <button type="button" className="back-btn" onClick={onCancel}>
              &larr; Wróć do sklepu
            </button>
            <button type="submit" className="confirm-btn">
              Potwierdzam i Płacę
            </button>
          </div>
        </form>

        {/* Prawa kolumna: Podsumowanie */}
        <div className="checkout-summary">
          <h3>Podsumowanie</h3>
          {cartItems.map((item) => (
            <div key={item.cartId} className="summary-row">
              <span>{item.name}</span>
              <span>{item.price} PLN</span>
            </div>
          ))}
          <div className="summary-total">
            <span>Do zapłaty:</span>
            <span>{total} PLN</span>
          </div>
          <p
            style={{ fontSize: "0.9rem", color: "#64748b", marginTop: "1rem" }}
          >
            Klikając "Potwierdzam", akceptujesz regulamin sklepu ElektroFunkcja.
          </p>
        </div>
      </div>
    </div>
  );
};

const Toast = ({ message, type }) => (
  <div className={`toast ${type}`}>{message}</div>
);

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [userBalance, setUserBalance] = useState(0);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState(null);
  const [activeCategory, setActiveCategory] = useState("");

  const [currentView, setCurrentView] = useState("shop");

  useEffect(() => {
    fetchProducts("");
    fetchUser();
  }, []);

  const fetchProducts = (category) => {
    const url = category
      ? `http://localhost:3000/products?category=${category}`
      : "http://localhost:3000/products";
    fetch(url)
      .then((res) => res.json())
      .then(setProducts)
      .catch(console.error);
  };

  const fetchUser = () => {
    fetch("http://localhost:3000/user")
      .then((res) => res.json())
      .then((u) => setUserBalance(u.balance));
  };

  const showNotification = (msg, type) => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addToCart = (product) => {
    const cartItem = { ...product, cartId: Date.now() + Math.random() };
    setCart((prev) => [...prev, cartItem]);
    showNotification(`Dodano: ${product.name}`, "success");
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((item) => item.cartId !== id));

  const proceedToCheckout = () => {
    setIsCartOpen(false);
    setCurrentView("checkout");
  };

  const handleConfirmOrder = (customerData) => {
    const productIds = cart.map((item) => item.id);

    const orderPayload = {
      productIds,
      customer: customerData,
    };

    fetch("http://localhost:3000/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(orderPayload),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          showNotification(data.msg, "success");
          setCart([]);
          setUserBalance(data.newBalance);
          setCurrentView("shop");
        } else {
          showNotification(`Błąd: ${data.msg}`, "error");
        }
      })
      .catch(() => showNotification("Błąd połączenia", "error"));
  };

  return (
    <div className="app-container">
      <Header
        cartCount={cart.length}
        userBalance={userBalance}
        toggleCart={() => setIsCartOpen(true)}
        goHome={() => setCurrentView("shop")}
      />

      {/* Warunkowe renderowanie widoku */}
      {currentView === "shop" ? (
        <>
          <CategoryFilters
            activeCategory={activeCategory}
            onFilter={(cat) => {
              setActiveCategory(cat);
              fetchProducts(cat);
            }}
          />
          <main className="products-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
            ))}
          </main>
        </>
      ) : (
        <CheckoutView
          cartItems={cart}
          onConfirmOrder={handleConfirmOrder}
          onCancel={() => setCurrentView("shop")}
        />
      )}

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onRemove={removeFromCart}
        onProceedToCheckout={proceedToCheckout}
      />

      {notification && (
        <div className="toast-container">
          <Toast message={notification.msg} type={notification.type} />
        </div>
      )}
    </div>
  );
};

export default App;
