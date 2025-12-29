const express = require("express");
const router = express.Router();
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

const {
  addNewFruit,
  getAllFruits,
  getFruitById,
  editFruit,
  updateFruit,
  deleteFruit,
} = require("../controllers/fruitController.js");

const {
  authenticateToken,
  isAdmin,
} = require("../middleware/authMiddleware.js");

router.post(
  "/addFruit",
  authenticateToken,
  isAdmin,
  upload.single("image"),
  addNewFruit
);

router.get("/allFruits", getAllFruits); //show
router.get("/fruits/:id", getFruitById); //show particular
router.get("/stock/:id/edit", authenticateToken, isAdmin, editFruit);
router.put(
  "/stock/:id",
  authenticateToken,
  isAdmin,
  upload.single("image"),
  updateFruit
);
router.delete("/fruits/:id", authenticateToken, isAdmin, deleteFruit);

module.exports = router;
