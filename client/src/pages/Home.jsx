import React, { useState, useEffect } from "react";
import { productAPI } from "../api/api";
import ProductCard from "../components/ProductCard";
import {
  Search,
  Filter,
  ShoppingBag,
  Truck,
  Shield,
  CreditCard,
  TrendingUp,
} from "lucide-react";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("");
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetchProducts();
  }, [searchTerm, category]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (category) params.category = category;

      const response = await productAPI.getAllProducts(params);
      setProducts(response.data);

      // Extract unique categories
      const uniqueCategories = [
        ...new Set(response.data.map((p) => p.category)),
      ];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
  };

  return (
    <div>
      {/* Hero Banner */}
      <div
        className="hero-banner"
        style={{
          background: "linear-gradient(135deg, #020617, #0f172a)",
          color: "white",
          padding: "80px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-7">
              <h1
                className="display-3 fw-bold mb-3"
                style={{ fontSize: "3.5rem" }}
              >
                Welcome to ShopSphere
              </h1>
              <p
                className="lead mb-4"
                style={{ fontSize: "1.3rem", opacity: 0.95 }}
              >
                Your one-stop shop for the latest products.
              </p>
              <p className="mb-4" style={{ fontSize: "1.1rem", opacity: 0.9 }}>
                Discover amazing deals on electronics, footwear, accessories and
                more!
              </p>
              <div className="d-flex gap-3">
                <button
                  className="btn btn-light btn-lg px-4 py-3"
                  onClick={() =>
                    document
                      .getElementById("products-section")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <ShoppingBag
                    size={20}
                    className="me-2"
                    style={{ display: "inline" }}
                  />
                  Shop Now
                </button>
                <button className="btn btn-outline-light btn-lg px-4 py-3">
                  <TrendingUp
                    size={20}
                    className="me-2"
                    style={{ display: "inline" }}
                  />
                  View Deals
                </button>
              </div>
            </div>
            <div className="col-md-5 text-center d-none d-md-block">
              <div
                style={{
                  background: "rgba(255,255,255,0.1)",
                  borderRadius: "20px",
                  padding: "40px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <ShoppingBag size={120} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-5 bg-light">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3 col-sm-6">
              <div className="text-center">
                <div className="mb-3">
                  <Truck size={48} className="text-primary" />
                </div>
                <h5>Free Shipping</h5>
                <p className="text-muted small mb-0">On all orders over ₹500</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="text-center">
                <div className="mb-3">
                  <Shield size={48} className="text-primary" />
                </div>
                <h5>Secure Payment</h5>
                <p className="text-muted small mb-0">
                  100% secure transactions
                </p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="text-center">
                <div className="mb-3">
                  <CreditCard size={48} className="text-primary" />
                </div>
                <h5>Easy Returns</h5>
                <p className="text-muted small mb-0">30-day return policy</p>
              </div>
            </div>
            <div className="col-md-3 col-sm-6">
              <div className="text-center">
                <div className="mb-3">
                  <ShoppingBag size={48} className="text-primary" />
                </div>
                <h5>Quality Products</h5>
                <p className="text-muted small mb-0">Curated selection</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      {categories.length > 0 && (
        <div className="py-5">
          <div className="container">
            <h3 className="text-center mb-4">Shop by Category</h3>
            <div className="row g-3 justify-content-center">
              {categories.map((cat) => (
                <div key={cat} className="col-md-2 col-sm-4 col-6">
                  <button
                    className={`btn w-100 ${category === cat ? "btn-primary" : "btn-outline-primary"}`}
                    onClick={() => setCategory(cat === category ? "" : cat)}
                  >
                    {cat}
                  </button>
                </div>
              ))}
              {category && (
                <div className="col-md-2 col-sm-4 col-6">
                  <button
                    className="btn btn-outline-secondary w-100"
                    onClick={() => setCategory("")}
                  >
                    Clear Filter
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Search and Filter Section */}
      <div className="container mt-4" id="products-section">
        <div className="row mb-4">
          <div className="col-md-8 mx-auto">
            <div className="input-group input-group-lg shadow-sm">
              <span className="input-group-text bg-white border-end-0">
                <Search size={24} />
              </span>
              <input
                type="text"
                className="form-control border-start-0"
                placeholder="Search for products..."
                value={searchTerm}
                onChange={handleSearch}
                style={{ fontSize: "1.1rem" }}
              />
              {searchTerm && (
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setSearchTerm("")}
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Featured Products */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="mb-0">
            {category ? `${category} Products` : "Featured Products"}
          </h3>
          {products.length > 0 && (
            <span
              className="badge bg-primary"
              style={{ fontSize: "1rem", padding: "8px 16px" }}
            >
              {products.length} {products.length === 1 ? "product" : "products"}
            </span>
          )}
        </div>

        {loading ? (
          <div className="text-center py-5">
            <div
              className="spinner-border text-primary"
              role="status"
              style={{ width: "3rem", height: "3rem" }}
            >
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-3 text-muted">Loading amazing products...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-5">
            <ShoppingBag size={80} className="text-muted mb-3" />
            <h4>No products found</h4>
            <p className="text-muted">
              Try adjusting your search or filter criteria
            </p>
            {(searchTerm || category) && (
              <button
                className="btn btn-primary mt-3"
                onClick={() => {
                  setSearchTerm("");
                  setCategory("");
                }}
              >
                Clear All Filters
              </button>
            )}
          </div>
        ) : (
          <div className="row g-4 mb-5">
            {products.map((product) => (
              <div key={product._id} className="col-md-6 col-lg-3">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Call to Action Section */}
      <div className="bg-primary text-white py-5 mt-5">
        <div className="container text-center">
          <h2 className="mb-3">Start Shopping Today!</h2>
          <p className="lead mb-4">Join thousands of happy customers</p>
          <button
            className="btn btn-light btn-lg px-5"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Browse Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
