const Notification = require("../models/notificationSchema");

module.exports.getAllNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find();
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
