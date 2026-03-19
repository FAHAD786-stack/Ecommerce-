import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ShoppingCart,
  User,
  LogOut,
  Home,
  Store,
  LayoutDashboard,
  Sun,
  Moon,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Header = () => {
  const { user, isAuthenticated, logout, isAdmin } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    updateCartCount();
    window.addEventListener("cartUpdated", updateCartCount);
    return () =>
      window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    setCartCount(count);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-theme shadow-sm sticky-top">
      <div className="container">

        {/* BRAND */}
        <Link className="navbar-brand fw-bold" to="/">
          <Store className="me-2" size={24} />
          ShopSphere
        </Link>

        {/* ☰ TOGGLER (MOBILE BUTTON) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* COLLAPSIBLE CONTENT */}
        <div className="collapse navbar-collapse" id="navbarContent">

          {/* LEFT MENU */}
          {isAuthenticated && (
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">

              <li className="nav-item">
                <Link className="nav-link" to="/">
                  <Home size={18} className="me-1" />
                  Home
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link position-relative" to="/cart">
                  <ShoppingCart size={18} className="me-1" />
                  Cart
                  {cartCount > 0 && (
                    <span className="badge bg-danger ms-1">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </li>

              {isAdmin() && (
                <li className="nav-item">
                  <Link className="nav-link" to="/admin">
                    <LayoutDashboard size={18} className="me-1" />
                    Admin
                  </Link>
                </li>
              )}
            </ul>
          )}

          {/* RIGHT MENU */}
          <ul className="navbar-nav ms-auto align-items-center">

            {/* THEME TOGGLE */}
            <li className="nav-item me-2">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={toggleTheme}
              >
                {theme === "light" ? <Moon size={16} /> : <Sun size={16} />}
              </button>
            </li>

            {!isAuthenticated ? (
              <li className="nav-item">
                <Link className="btn btn-primary btn-sm" to="/login">
                  Sign In
                </Link>
              </li>
            ) : (
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle"
                  role="button"
                  data-bs-toggle="dropdown"
                >
                  <User size={18} className="me-1" />
                  {user?.name}
                </span>

                <ul className="dropdown-menu dropdown-menu-end">
                  <li>
                    <Link className="dropdown-item" to="/orders">
                      My Orders
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  <li>
                    <button
                      className="dropdown-item"
                      onClick={handleLogout}
                    >
                      <LogOut size={16} className="me-1" />
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
