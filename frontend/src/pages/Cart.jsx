import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setCart(response.data.cart);
      }
    } catch (error) {
      console.error("Cart error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to load cart"
      );
    }
  };

  const updateQuantity = async (productId, newQuantity) => {
    if (newQuantity < 1) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await API.put(
        `/cart/${productId}`,
        {
          quantity: newQuantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setCart(response.data.cart);
      }
    } catch (error) {
      console.error("Quantity update error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to update quantity"
      );
    }
  };

  const removeItem = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.delete(
        `/cart/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setCart(response.data.cart);
      }
    } catch (error) {
      console.error("Remove item error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to remove item"
      );
    }
  };

  const getTotal = () => {
    if (!cart?.items) return 0;

    return cart.items.reduce(
      (total, item) =>
        total +
        item.product.price * item.quantity,
      0
    );
  };

  if (!cart) {
    return (
      <div className="cart-page">
        <h2>Loading cart...</h2>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <div className="cart-header">
        <h1>🛒 Shopping Cart</h1>
        <p>
          Review your items before checkout
        </p>
      </div>

      {message && (
        <div className="cart-message">
          {message}
        </div>
      )}

      {cart.items.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">
            🛒
          </div>

          <h2>Your cart is empty</h2>

          <p>
            Add some products to your cart.
          </p>

          <Link
            to="/products"
            className="continue-shopping"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="cart-layout">

          <div className="cart-items">

            {cart.items.map((item) => (
              <div
                className="cart-item"
                key={item.product._id}
              >

                <div className="cart-item-image">
                  {item.product.image ? (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                    />
                  ) : (
                    "🛍️"
                  )}
                </div>

                <div className="cart-item-details">

                  <h2>
                    {item.product.name}
                  </h2>

                  <p>
                    {item.product.category}
                  </p>

                  <strong>
                    ₹{item.product.price}
                  </strong>

                  <div className="quantity-controls">

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity - 1
                        )
                      }
                      disabled={item.quantity <= 1}
                    >
                      −
                    </button>

                    <span>
                      {item.quantity}
                    </span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-cart-btn"
                    onClick={() =>
                      removeItem(
                        item.product._id
                      )
                    }
                  >
                    Remove
                  </button>

                </div>

                <div className="cart-item-total">
                  ₹
                  {item.product.price *
                    item.quantity}
                </div>

              </div>
            ))}

          </div>

          <div className="cart-summary">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Items</span>

              <span>
                {cart.items.reduce(
                  (total, item) =>
                    total + item.quantity,
                  0
                )}
              </span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>

              <strong>
                ₹{getTotal()}
              </strong>
            </div>

            <div className="summary-row">
              <span>Delivery</span>

              <span>Free</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>

              <strong>
                ₹{getTotal()}
              </strong>
            </div>

            <Link
              to="/checkout"
              className="checkout-btn"
            >
              Proceed to Checkout →
            </Link>

          </div>

        </div>
      )}

    </div>
  );
}

export default Cart;