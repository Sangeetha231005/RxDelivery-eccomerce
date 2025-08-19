import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../context/WishlistContext";
import Navbar from "./Navbar";
import "../styles/Wishlist.css"; // make sure path is correct

function Wishlist() {
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  const handleAddToCart = (item) => {
    alert(`${item.Medicine_Name} added to cart!`);
  };

  const handleRemoveFromWishlist = (item) => {
    if (window.confirm(`Remove "${item.Medicine_Name}" from wishlist?`)) {
      toggleWishlist(item);
    }
  };

  return (
    <>
      <Navbar />
      <div className="wishlist-wrapper">
        <h2>My Wishlist ({wishlist.length})</h2>
        {wishlist.length === 0 ? (
          <p className="empty-msg">Your wishlist is empty.</p>
        ) : (
          <div className="products-grid">
            {wishlist.map((p) => (
              <div key={p._id} className="product-card wishlist-item fade-in">
                <Link to={`/product/${p._id}`} className="product-link">
                  <img
                    src={p.Image_URL || "https://via.placeholder.com/150"}
                    alt={p.Medicine_Name}
                    className="product-image"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "https://via.placeholder.com/150";
                    }}
                  />
                  <h4>{p.Medicine_Name}</h4>
                </Link>
                <p>Price: ₹{p.price ?? p.Price ?? "N/A"}</p>

                <button
                  className="btn add-btn"
                  onClick={() => handleAddToCart(p)}
                >
                  Add to Cart
                </button>

                <button
                  className="btn remove-btn"
                  onClick={() => handleRemoveFromWishlist(p)}
                >
                  Remove from Wishlist
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Wishlist;
