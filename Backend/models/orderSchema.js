const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  items: [
    {
      fruitId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Fruit",
        required: true,
      },
      name: String,
      price: Number,
      quantity: Number,
      unit: String,
      image: String,
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
  },
  address: {
    fullname: String,
    phone: String,
    pincode: String,
    street: String,
    city: String,
    state: String,
    country: String,
  },
  paymentMethod: {
    type: String,
    enum: ["COD", "ONLINE_FAKE"],
    required: true,
  },
  paymentStatus: {
    type: String,
    enum: ["Pending", "Paid"],
    default: "Pending",
  },
  orderStatus: {
    type: String,
    enum: ["Processing", "Packed", "Shipped", "Delivered", "cancelled"],
    default: "Processing",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
module.exports = mongoose.model("Order", orderSchema);
