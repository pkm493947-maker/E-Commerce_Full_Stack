import { useEffect, useState } from "react";
import API from "../services/api";

function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");

      if (response.data.success) {
        setProducts(response.data.products);
      }
    } catch (error) {
      console.error("Products error:", error);
      setMessage("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.post(
        "/cart",
        {
          productId,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setMessage("✓ Product added to cart");

        setTimeout(() => {
          setMessage("");
        }, 2000);
      }
    } catch (error) {
      console.error("Cart error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to add product"
      );
    }
  };

  const categories = [
    "All",
    ...new Set(
      products.map((product) => product.category)
    ),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    return matchesSearch && matchesCategory;
  });

  if (loading) {
    return (
      <div className="products-page">
        <div className="products-loading">
          <div className="loading-spinner"></div>
          <h2>Loading products...</h2>
          <p>Please wait while we fetch the latest products.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">

      {/* Hero */}
      <section className="products-hero">

        <div className="hero-content">
          <span className="hero-badge">
            ✨ Discover something amazing
          </span>

          <h1>
            Shop smarter.
            <br />
            <span>Live better.</span>
          </h1>

          <p>
            Explore our collection of quality products
            at prices you'll love.
          </p>
        </div>

        <div className="hero-icon">
          🛍️
        </div>

      </section>

      {/* Header */}
      <div className="products-header">

        <div>
          <h2>Explore Products</h2>

          <p>
            {filteredProducts.length}{" "}
            {filteredProducts.length === 1
              ? "product"
              : "products"}{" "}
            available
          </p>
        </div>

      </div>

      {/* Success Message */}
      {message && (
        <div className="product-message">
          {message}
        </div>
      )}

      {/* Controls */}
      <div className="product-controls">

        <div className="search-wrapper">
          <span className="search-icon">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="search-input"
          />

          {search && (
            <button
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}
        </div>

        <div className="category-wrapper">

          <label>Category</label>

          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            className="category-select"
          >
            {categories.map((item) => (
              <option
                key={item}
                value={item}
              >
                {item}
              </option>
            ))}
          </select>

        </div>

      </div>

      {/* Category Pills */}
      <div className="category-pills">

        {categories.map((item) => (
          <button
            key={item}
            className={
              category === item
                ? "category-pill active"
                : "category-pill"
            }
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}

      </div>

      {/* Products */}
      {filteredProducts.length === 0 ? (

        <div className="no-products">

          <div className="no-products-icon">
            🔍
          </div>

          <h2>No products found</h2>

          <p>
            Try searching for another product
            or choose a different category.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="reset-products-btn"
          >
            View All Products
          </button>

        </div>

      ) : (

        <div className="products-grid">

          {filteredProducts.map((product) => (

            <div
              className="product-card"
              key={product._id}
            >

              {/* Product Image */}
              <div className="product-image">

                {product.image ? (

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                ) : (

                  <div className="product-placeholder">
                    🛍️
                  </div>

                )}

                <span className="product-category-badge">
                  {product.category}
                </span>

              </div>

              {/* Product Details */}
              <div className="product-content">

                <h3>
                  {product.name}
                </h3>

                <p className="product-description">
                  {product.description}
                </p>

                <div className="product-rating">
                  <span>★★★★★</span>
                  <small> 4.8</small>
                </div>

                <div className="product-bottom">

                  <div>
                    <span className="price-label">
                      Price
                    </span>

                    <strong className="product-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <span
                    className={
                      product.stock > 0
                        ? "product-stock"
                        : "product-stock out"
                    }
                  >
                    {product.stock > 0
                      ? `${product.stock} left`
                      : "Out of stock"}
                  </span>

                </div>

                <button
                  className="add-cart-btn"
                  onClick={() =>
                    addToCart(product._id)
                  }
                  disabled={product.stock === 0}
                >
                  {product.stock === 0
                    ? "Out of Stock"
                    : "🛒 Add to Cart"}
                </button>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default Products;