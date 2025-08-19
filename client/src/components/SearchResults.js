import React, { useEffect, useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import "../styles/SearchResults.css";

function SearchResults() {
  const { query } = useParams();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/medicines/search?q=${query || ""}`
        );
        setResults(res.data);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchResults();
  }, [query]);

  const handleAddToCart = (product) => {
    addToCart(product);
    alert(`${product.Medicine_Name} added to cart!`);
  };

  const handleToggleWishlist = (product) => {
    toggleWishlist(product);
    alert(
      wishlist.some((item) => item._id === product._id)
        ? `${product.Medicine_Name} removed from wishlist`
        : `${product.Medicine_Name} added to wishlist`
    );
  };

  const isInWishlist = (id) => wishlist.some((item) => item._id === id);

  return (
    <div className="search-results-wrapper">
      <Navbar />
      <div className="search-results-page">
        {loading ? (
          <h2 className="loading-text">Loading...</h2>
        ) : results.length === 0 ? (
          <h2 className="loading-text">
            No products found {query && `for "${query}"`}
          </h2>
        ) : (
          <>
            <h2 className="results-heading">
              {results.length} products {query && `for "${query}"`}
            </h2>
            <div className="products-grid">
              {results.map((p) => {
                const liked = isInWishlist(p._id);
                return (
                  <div key={p._id} className="product-card">
                    <Link
                      to={`/product/${p._id}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <img
                        src={p.Image_URL || "https://via.placeholder.com/150"}
                        alt={p.Medicine_Name}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "https://via.placeholder.com/150";
                        }}
                      />
                      <h4>{p.Medicine_Name}</h4>
                    </Link>

                    <p>Price: ₹{p.price ?? p.Price ?? "N/A"}</p>

                    <div className="btn-heart-wrapper">
                      <button
                        className="add-to-cart-btn"
                        onClick={() => handleAddToCart(p)}
                      >
                        Add to Cart
                      </button>

                      <span
                        className={`heart-icon ${liked ? "liked" : ""}`}
                        onClick={() => handleToggleWishlist(p)}
                        role="button"
                        aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ")
                            handleToggleWishlist(p);
                        }}
                      >
                        {liked ? "❤️" : "🩶"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
