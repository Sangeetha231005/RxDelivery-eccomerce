import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import { CartContext } from "../context/CartContext";
import "../styles/ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/medicines/${id}`);
        setProduct(res.data);
      } catch (err) {
        console.error("Error fetching product:", err);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      alert(`${product.Medicine_Name} added to cart!`);
    }
  };

  const handleBuyNow = () => {
    if (product) {
      alert(`Proceeding to buy: ${product.Medicine_Name}`);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!product) return <div className="not-found">No product found.</div>;

  return (
    <>
      <Navbar />

      <div className="product-details-wrapper">
        <div className="product-details-info">
          
          {/* Image inside the card */}
          <div className="product-card-image-container">
            <img
              src={product.Image_URL || "https://via.placeholder.com/800x400"}
              alt={product.Medicine_Name || "Product Image"}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/800x400";
              }}
              className="product-card-image"
            />
          </div>

          <h1>{product.Medicine_Name}</h1>

          <div className="product-description">
            <h3>Composition:</h3>
            <p>{product.Composition || "Not available"}</p>

            <h3>Uses:</h3>
            <p>{product.Uses || "Not available"}</p>

            <h3>Side Effects:</h3>
            <p>{product.Side_effects || "Not available"}</p>

            <h3>Manufacturer:</h3>
            <p>{product.Manufacturer || "Not available"}</p>
          </div>

          <div className="product-price">
            Price: ₹{product.price ?? product.Price ?? "N/A"}
          </div>

          <div className="reviews-text">
            <h3>Reviews</h3>
            <p><strong>Excellent Review:</strong> {product.Excellent_Review_Percent ?? "N/A"}%</p>
            <p><strong>Average Review:</strong> {product.Average_Review_Percent ?? "N/A"}%</p>
            <p><strong>Poor Review:</strong> {product.Poor_Review_Percent ?? "N/A"}%</p>
          </div>

          <div className="product-actions">
            <button className="buy-now-btn" onClick={handleBuyNow}>Buy Now</button>
            <button className="add-to-cart-btn" onClick={handleAddToCart}>Add to Cart</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetails;
