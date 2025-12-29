const express = require("express");
const router = express.Router();
const {
  getAllNotifications,
} = require("../controllers/notificationController");

router.get("/notifications", getAllNotifications);

module.exports = router;
