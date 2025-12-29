const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const stockHistorySchema = new mongoose.Schema({
  date: { type: Date, default: Date.now },
  addedStock: { type: Number, required: true },
  updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
});

const fruitSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: String,
    category: {
      type: String,
      default: "general",
    },
    image: {
      url: {
        type: String,
        required: true,
      },
    },
    price: {
      type: Number,
      required: true,
    },
    priceUnit: {
      type: String,
      enum: ["INR", "USD", "EUR", "GBP", "AUD"],
      default: "INR",
    },
    unit: {
      type: String,
      enum: ["kg", "piece", "dozen"],
      default: "kg",
    },
    weightPerUnit: {
      type: Number,
      default: null,
    },

    stockQuantity: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    status: {
      type: String,
      enum: [
        "in stock",
        "out of stock",
        "unavailable",
        "discontinued",
        "available",
      ],
      default: "in stock",
    },
    discount: {
      type: Number,
      default: 0,
    },
    stockHistory: [stockHistorySchema],
    sku: {
      type: String,
      unique: true,
    },
    slug: {
      type: String,
      unique: true,
    },
    tags: [String],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },

  { timestamps: true }
);
fruitSchema.pre("save", function (next) {
  if (!this.sku) {
    this.sku = "Fruit-" + Date.now();
  }
  next();
});
fruitSchema.pre("save", function (next) {
  this.slug = this.name.toLowerCase().replace(/\s+/g, "-");
  next();
});
const Fruit = mongoose.model("Fruit", fruitSchema);
module.exports = Fruit;
