const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middleware/authMiddleware");
const {
  createOrder,
  getOrderById,
  getMyOrders,
  cancelOrder,
} = require("../controllers/orderController");

router.post("/order/pay", authenticateToken, createOrder);
router.get("/order/my-orders", authenticateToken, getMyOrders);
router.get("/order/:id", authenticateToken, getOrderById);
router.put("/order/cancel/:id", authenticateToken, cancelOrder);

module.exports = router;
