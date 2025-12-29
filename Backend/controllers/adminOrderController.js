const Order = require("../models/orderSchema");
const Fruit = require("../models/fruitSchema");

module.exports.getAllOrdersAdmin = async (req, res) => {
  try {
    const orders = await Order.find().populate("userId", "username email");
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

module.exports.getOrderByAdmin = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate(
      "userId",
      "username email"
    );
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ message: "server error" });
  }
};

module.exports.updateOrderStatusAdmin = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (orderStatus === "cancelled" && order.orderStatus !== "cancelled") {
      for (const item of order.items) {
        const fruit = await Fruit.findById(item.fruitId);
        if (fruit) {
          fruit.stockQuantity += item.quantity;
          fruit.status = fruit.stockQuantity > 0 ? "available" : fruit.status;
          await fruit.save();
        }
      }
    }

    order.orderStatus = orderStatus;
    await order.save();
    res.json({ success: true, message: "Order status updated", order });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
};
