import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaBell, FaShoppingCart, FaUserCircle, FaSignOutAlt, FaSearch, FaHeart, FaCapsules } from "react-icons/fa";
import axios from "axios";
import "../styles/Navbar.css";

function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { cartItems, clearCart } = useContext(CartContext);
  const { wishlist, clearWishlist } = useContext(WishlistContext);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search/${searchQuery.trim()}`);
    }
  };

  const handleLogout = async () => {
    try {
      // Clear client-side state first
      clearCart();
      clearWishlist();
      localStorage.clear();
      sessionStorage.clear();

      // Then call server logout
      await axios.post('http://localhost:5000/api/logout', {}, { 
        withCredentials: true 
      });

      // Force full page reload to clear all state
      window.location.href = '/home';
    } catch (err) {
      console.error('Logout failed:', err);
      window.location.href = '/home';
    }
  };

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <FaCapsules className="tablet-icon" />
        <h2 className="logo" onClick={() => navigate("/dashboard")}>
          RxDelivery
        </h2>
      </div>
      
      <div className="navbar-center">
        <form className="search-container" onSubmit={handleSearch}>
          <FaSearch className="search-icon" />
          <input
            type="text"
            className="search-input"
            placeholder="Search by use or manufacturer..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search products"
          />
        </form>
      </div>
      
      <div className="navbar-right">
        {/* Wishlist */}
        <div
          className="icon-container"
          role="button"
          tabIndex={0}
          aria-label="Go to wishlist"
          onClick={() => navigate("/wishlist")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate("/wishlist");
          }}
        >
          <FaHeart className="nav-icon" />
          {wishlist.length > 0 && (
            <span className="cart-count" aria-live="polite">
              {wishlist.length}
            </span>
          )}
        </div>
        
        {/* Notifications */}
        <div
          className="icon-container"
          role="button"
          tabIndex={0}
          aria-label="Notifications"
          onClick={() => navigate("/notifications")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate("/notifications");
          }}
        >
          <FaBell className="nav-icon" />
        </div>
        
        {/* Cart */}
        <div
          className="icon-container"
          role="button"
          tabIndex={0}
          aria-label="Go to cart"
          onClick={() => navigate("/cart")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate("/cart");
          }}
        >
          <FaShoppingCart className="nav-icon" />
          {cartItems.length > 0 && (
            <span className="cart-count" aria-live="polite">
              {cartItems.length}
            </span>
          )}
        </div>
        
        {/* User Profile */}
        <div
          className="icon-container"
          role="button"
          tabIndex={0}
          aria-label="User profile"
          onClick={() => navigate("/profile")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") navigate("/profile");
          }}
        >
          <FaUserCircle className="nav-icon" />
        </div>
        
        {/* Logout Button */}
        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;