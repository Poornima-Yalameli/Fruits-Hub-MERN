const express = require("express");
const router = express.Router();
const {
  registerAdmin,
  loginAdmin,
  logOutAdmin,
} = require("../controllers/adminController");

router.post("/adminRegister", registerAdmin);
router.post("/adminLogin", loginAdmin);
router.post("/adminLogout", logOutAdmin);

module.exports = router;
