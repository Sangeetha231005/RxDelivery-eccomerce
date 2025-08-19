import React from "react";
import { Routes, Route } from "react-router-dom";  // no BrowserRouter here
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import LandingPage from './components/LandingPage';
import Register from './components/Register';
import Verify from './components/Verify';
import SearchResults from './components/SearchResults';
import ProductDetails from './components/ProductDetails';
import CartPage from './components/CartPage';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import Wishlist from "./components/Wishlist";
export default function App() {
  return (
    <CartProvider>
      <WishlistProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify/:token" element={<Verify />} />
          <Route path="/search/:query" element={<SearchResults />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/wishlist" element={<Wishlist />} />
        </Routes>
      </WishlistProvider>
    </CartProvider>
  );
}
