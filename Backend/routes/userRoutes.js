const express = require("express");
const router = express.Router();

const {
  signupUser,
  getProfile,
  loginUser,
  logoutUser,
  addAddress,
  getAddresses,
  resetPassword,
} = require("../controllers/userController");
const { authenticateToken } = require("../middleware/authMiddleware");

router.post("/signup", signupUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/profile", authenticateToken, getProfile);
router.post("/addAddress", authenticateToken, addAddress);
router.get("/getAddress", authenticateToken, getAddresses);
router.post("/resetPassword", resetPassword);

module.exports = router;
