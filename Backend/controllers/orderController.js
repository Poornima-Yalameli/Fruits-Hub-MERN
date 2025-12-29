const Order = require("../models/orderSchema");
const Cart = require("../models/cartSchema");
const Fruit = require("../models/fruitSchema");
const User = require("../models/userSchema");
const mongoose = require("mongoose");
const Notification = require("../models/notificationSchema");

module.exports.createOrder = async (req, res) => {
  const { items, totalAmount, address, paymentMethod } = req.body;
  const userId = req.user.id;

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  const order = new Order({
    userId,
    items,
    totalAmount,
    address,
    paymentMethod,
    paymentStatus: paymentMethod === "ONLINE_FAKE" ? "Paid" : "Pending",
  });
  await order.save();

  await Notification.create({
    message: `New order placed by user ID: ${userId}`,
    addedBy: user.username,
  });

  // reduce stock after purchase
  for (const item of items) {
    const fruit = await Fruit.findById(item.fruitId);

    if (!fruit) {
      throw new Error("Fruit not found");
    }

    if (fruit.stockQuantity < item.quantity) {
      throw new Error("not enough stock for" + fruit.name);
    }
    fruit.stockQuantity -= item.quantity;

    if (fruit.stockQuantity === 0) {
      fruit.status = "out of stock";
    }
    await fruit.save();
  }
  await Cart.findOneAndUpdate({ userId }, { items: [] });
  res.json({ success: true, message: "Order placed successfully", order });
};

module.exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ order });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: new mongoose.Types.ObjectId(req.user.id),
    });
    console.log("Logged-in user id:", req.user.id);
    res.json({ success: true, orders });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.cancelOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const userId = req.user.id;

    const order = await Order.findOne({ _id: orderId, userId });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    if (["shipped", "Delivered"].includes(order.orderStatus)) {
      return res
        .status(400)
        .json({ message: "Order cannot be cancelled at this stage" });
    }

    for (const item of order.items) {
      const fruit = await Fruit.findById(item.fruitId);

      if (fruit) {
        fruit.stockQuantity += item.quantity;
        fruit.status = fruit.stockQuantity > 0 ? "available" : fruit.status;
        await fruit.save();
      }
    }
    order.orderStatus = "cancelled";
    await order.save();
    await Notification.create({
      message: `Order cancelled by user ID: ${userId}`,
      addedBy: user.username,
    });
    res.json({ success: true, message: "Order cancelled", order });
  } catch (err) {
    console.error("Cancel order error:", err);
    return res.status(500).json({ message: err.message });
  }
};
