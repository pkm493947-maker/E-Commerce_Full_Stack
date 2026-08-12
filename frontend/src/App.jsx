import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  const isLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <BrowserRouter>
      {isLoggedIn && (
        <Navbar theme={theme} toggleTheme={toggleTheme} />
      )}

      <main className="app-main">
        <Routes>
          <Route
            path="/"
            element={
              isLoggedIn ? (
                <Navigate to="/products" replace />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route
            path="/products"
            element={
              isLoggedIn ? <Products /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/cart"
            element={
              isLoggedIn ? <Cart /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/checkout"
            element={
              isLoggedIn ? <Checkout /> : <Navigate to="/login" />
            }
          />

          <Route
            path="/orders"
            element={
              isLoggedIn ? <Orders /> : <Navigate to="/login" />
            }
          />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

function Navbar({ theme, toggleTheme }) {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/products" className="navbar-brand">
          <span className="brand-icon">🛍️</span>
          <span>
            <strong>ShopEase</strong>
            <small>Smart Shopping</small>
          </span>
        </Link>

        <div className="navbar-links">

          <Link to="/products" className="nav-link">
            🏠 <span>Products</span>
          </Link>

          <Link to="/cart" className="nav-link">
            🛒 <span>Cart</span>
          </Link>

          <Link to="/orders" className="nav-link">
            📦 <span>Orders</span>
          </Link>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title="Toggle theme"
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {user && (
            <span className="navbar-user">
              <span className="user-avatar">
                {user.name?.charAt(0).toUpperCase()}
              </span>

              <span className="user-name">
                Hi, {user.name}
              </span>
            </span>
          )}

          <button
            className="logout-btn"
            onClick={logout}
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
}

export default App;