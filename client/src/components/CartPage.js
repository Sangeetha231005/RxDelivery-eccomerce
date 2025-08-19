import React, { useContext } from "react";
import Navbar from "../components/Navbar";
import { CartContext } from "../context/CartContext";
import "../styles/CartPage.css";

function CartPage() {
  const { cartItems, removeFromCart } = useContext(CartContext);
  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price || 0), 0);

  return (
    <div className="cart-page-wrapper">
      <Navbar />
      <div className="cart-page">
        <h2 className="cart-heading">Your Cart</h2>
        {cartItems.length === 0 ? (
          <p className="empty-cart-text">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item, index) => (
                <div key={index} className="cart-item-card">
                  <img
                    src={item.Image_URL || "https://via.placeholder.com/100"}
                    alt={item.Medicine_Name}
                    className="cart-item-img"
                  />
                  <div className="cart-item-info">
                    <h4>{item.Medicine_Name}</h4>
                    <p>Price: ₹{item.price}</p>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div className="cart-summary-box">
                <h3>Total: ₹{totalPrice}</h3>
                <button className="checkout-btn">Proceed to Checkout</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default CartPage;

