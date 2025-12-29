const express = require("express");
const router = express.Router();
const { authenticateToken } = require("../middleware/authMiddleware");
const {
  addToCart,
  getCart,
  editCartFruitQty,
  updateCartFruitQty,
  deleteCartItem,
} = require("../controllers/cartController");

router.post("/cart/add", authenticateToken, addToCart);
router.get("/cart", authenticateToken, getCart);
router.get("/cart/edit/:id", authenticateToken, editCartFruitQty);
router.put("/cart/update/:id", authenticateToken, updateCartFruitQty);
router.delete("/cart/item/:itemId", authenticateToken, deleteCartItem);

module.exports = router;
