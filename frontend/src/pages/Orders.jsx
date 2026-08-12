import { useEffect, useState } from "react";
import API from "../services/api";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await API.get("/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.error("Orders error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="orders-page">
        <h2>Loading your orders...</h2>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-header">
        <h1>📦 My Orders</h1>
        <p>Track and manage your orders</p>
      </div>

      {message && (
        <div className="orders-message">
          {message}
        </div>
      )}

      {orders.length === 0 ? (
        <div className="no-orders">
          <div className="no-orders-icon">📦</div>

          <h2>No Orders Yet</h2>

          <p>
            You haven't placed any orders yet.
          </p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div className="order-card" key={order._id}>
              
              <div className="order-top">
                <div>
                  <span className="order-label">
                    ORDER ID
                  </span>

                  <h3>{order._id}</h3>
                </div>

                <span
                  className={`order-status ${order.orderStatus
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {order.orderStatus}
                </span>
              </div>

              <div className="order-info-grid">
                <div>
                  <span>Payment</span>
                  <strong>
                    {order.paymentMethod}
                  </strong>
                </div>

                <div>
                  <span>Payment Status</span>
                  <strong>
                    {order.paymentStatus}
                  </strong>
                </div>

                <div>
                  <span>Total Amount</span>
                  <strong>
                    ₹{order.totalAmount}
                  </strong>
                </div>
              </div>

              <div className="order-items">
                <h3>Items</h3>

                {order.items.map((item, index) => (
                  <div
                    className="order-item"
                    key={index}
                  >
                    <div className="order-item-icon">
                      🛍️
                    </div>

                    <div>
                      <strong>{item.name}</strong>
                      <p>
                        Quantity: {item.quantity}
                      </p>
                    </div>

                    <strong>
                      ₹
                      {item.price *
                        item.quantity}
                    </strong>
                  </div>
                ))}
              </div>

              <div className="shipping-section">
                <h3>📍 Delivery Address</h3>

                <p>
                  <strong>
                    {order.shippingAddress.fullName}
                  </strong>
                </p>

                <p>
                  {order.shippingAddress.phone}
                </p>

                <p>
                  {order.shippingAddress.address}
                </p>

                <p>
                  {order.shippingAddress.city},{" "}
                  {order.shippingAddress.state} -{" "}
                  {order.shippingAddress.pincode}
                </p>
              </div>

              <div className="order-footer">
                <span>
                  Ordered on{" "}
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </span>

                <strong>
                  Total: ₹{order.totalAmount}
                </strong>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;