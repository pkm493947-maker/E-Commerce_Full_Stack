const express = require("express");

const {
    placeOrder,
    getMyOrders,
    getOrderById,
    updateOrderStatus
} = require("../controllers/orderController");

const {
    protect,
    adminOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

// User routes
router.post("/", protect, placeOrder);
router.get("/", protect, getMyOrders);
router.get("/:id", protect, getOrderById);

// Admin route
router.put("/:id/status", protect, adminOnly, updateOrderStatus);

module.exports = router;