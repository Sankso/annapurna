"use client";

import { useState } from "react";

const menuItems = [
  { name: "Samosa", price: 30, emoji: "🥟" },
  { name: "Pav Bhaji", price: 120, emoji: "🍲" },
  { name: "Chole Bhature", price: 100, emoji: "🫓" },
  { name: "Pizza", price: 200, emoji: "🍕" },
  { name: "Mango Lassi", price: 60, emoji: "🥭" },
  { name: "Biryani", price: 180, emoji: "🍚" },
  { name: "Masala Dosa", price: 90, emoji: "🥞" },
  { name: "Gulab Jamun", price: 50, emoji: "🍩" },
];

export default function MenuSection() {
  const [cart, setCart] = useState({});
  const [justAdded, setJustAdded] = useState(null);

  function handleAdd(itemName, price) {
    setCart((prev) => ({
      ...prev,
      [itemName]: {
        qty: (prev[itemName]?.qty || 0) + 1,
        price,
      },
    }));

    // Flash "Added!" feedback
    setJustAdded(itemName);
    setTimeout(() => setJustAdded(null), 700);
  }

  function handleRemove(itemName) {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[itemName]?.qty > 1) {
        updated[itemName] = { ...updated[itemName], qty: updated[itemName].qty - 1 };
      } else {
        delete updated[itemName];
      }
      return updated;
    });
  }

  const totalItems = Object.values(cart).reduce((sum, v) => sum + v.qty, 0);
  const totalPrice = Object.values(cart).reduce((sum, v) => sum + v.qty * v.price, 0);

  return (
    <div className="glass-card">
      <h2 className="section-title">
        <span className="icon">🍽️</span> Our Menu
        {totalItems > 0 && (
          <span className="cart-badge">{totalItems} item{totalItems > 1 ? "s" : ""}</span>
        )}
      </h2>

      <div className="menu-grid">
        {menuItems.map((item) => {
          const inCart = cart[item.name]?.qty || 0;
          const isAdded = justAdded === item.name;

          return (
            <div
              key={item.name}
              className={`menu-item clickable ${inCart > 0 ? "selected" : ""} ${isAdded ? "pop" : ""}`}
              onClick={() => handleAdd(item.name, item.price)}
            >
              <span className="emoji">{item.emoji}</span>
              <div className="name">{item.name}</div>
              <div className="price">₹{item.price}</div>

              {inCart > 0 && (
                <div className="item-qty-row">
                  <button
                    className="qty-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemove(item.name);
                    }}
                  >
                    −
                  </button>
                  <span className="qty-count">{inCart}</span>
                  <button
                    className="qty-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAdd(item.name, item.price);
                    }}
                  >
                    +
                  </button>
                </div>
              )}

              {isAdded && <div className="added-flash">Added!</div>}
            </div>
          );
        })}
      </div>

      {totalItems > 0 && (
        <div className="cart-summary">
          <div className="cart-summary-text">
            🛒 <strong>{totalItems}</strong> item{totalItems > 1 ? "s" : ""} &bull; Total: <strong>₹{totalPrice}</strong>
          </div>
          <button
            className="cart-order-btn"
            onClick={() => {
              // Open the Dialogflow Messenger chat widget
              const bubble = document.querySelector("df-messenger");
              if (bubble) {
                bubble.setAttribute("expand", "true");
              }
            }}
          >
            Place order via chatbot →
          </button>
        </div>
      )}
    </div>
  );
}
