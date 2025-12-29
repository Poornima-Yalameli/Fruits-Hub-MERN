const express = require("express");
const router = express.Router();

const {
  getAllOrdersAdmin,
  getOrderByAdmin,
  updateOrderStatusAdmin,
} = require("../controllers/adminOrderController");

router.get("/adminAllOrders", getAllOrdersAdmin);
router.get("/orders/admin/:id", getOrderByAdmin);
router.put("/orders/admin/:id", updateOrderStatusAdmin);

module.exports = router;
