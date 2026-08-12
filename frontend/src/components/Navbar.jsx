import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
    window.location.reload();
  };

  if (!token) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <div className="navbar-brand">
          <Link to="/products">
            🛍️ E-Commerce
          </Link>
        </div>

        <div className="navbar-links">

          <Link to="/products">
            Products
          </Link>

          <Link to="/cart">
            🛒 Cart
          </Link>

          <Link to="/orders">
            📦 Orders
          </Link>

          {user && (
            <span className="navbar-user">
              Hi, {user.name}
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

export default Navbar;