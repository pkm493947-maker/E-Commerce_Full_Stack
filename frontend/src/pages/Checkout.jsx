import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Checkout() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      const response = await API.post(
        "/orders",
        {
          shippingAddress: formData,
          paymentMethod: "COD",
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setMessage("Order placed successfully!");

        setTimeout(() => {
          navigate("/orders");
        }, 1000);
      }
    } catch (error) {
      console.error("Order error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to place order"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-header">
        <h1>💳 Checkout</h1>
        <p>Complete your order details</p>
      </div>

      <div className="checkout-layout">

        {/* Shipping Details */}
        <div className="checkout-card">
          <h2>📍 Shipping Address</h2>

          <form onSubmit={placeOrder}>
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Address</label>
              <textarea
                name="address"
                placeholder="Enter your complete address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="checkout-row">
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                name="pincode"
                placeholder="Enter pincode"
                value={formData.pincode}
                onChange={handleChange}
                required
              />
            </div>

            <h2 className="payment-title">
              💵 Payment Method
            </h2>

            <div className="payment-option">
              <input
                type="radio"
                checked
                readOnly
              />

              <div>
                <strong>Cash on Delivery</strong>
                <p>Pay when your order arrives.</p>
              </div>
            </div>

            <button
              type="submit"
              className="place-order-btn"
              disabled={loading}
            >
              {loading
                ? "Placing Order..."
                : "🛍️ Place Order"}
            </button>

            {message && (
              <div className="checkout-message">
                {message}
              </div>
            )}
          </form>
        </div>

        {/* Order Information */}
        <div className="checkout-summary">
          <h2>Order Information</h2>

          <div className="checkout-summary-item">
            <span>Payment</span>
            <strong>Cash on Delivery</strong>
          </div>

          <div className="checkout-summary-item">
            <span>Delivery</span>
            <strong>FREE</strong>
          </div>

          <hr />

          <p className="secure-text">
            🔒 Your order information is secure.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Checkout;