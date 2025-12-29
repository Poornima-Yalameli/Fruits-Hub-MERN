const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true,
  },
  username: {
    type: String,
    required: true,
  },
  items: [
    {
      fruitId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Fruit",
        required: true,
      },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      image: { type: String },
      quantity: { type: Number, default: 1, min: 1 },
      unit: { type: String, required: true },
    },
  ],
});
module.exports = mongoose.model("Cart", cartSchema);
