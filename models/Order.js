const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    items: [
      {
        productId: String,
        title: String,
        price: Number,
        quantity: Number,
        image: String,
        size: String,
      },
    ],

    shippingInfo: {
      name: String,
      email: String,
      phone: String,
      address: String,
      city: String,
      postalCode: String,
    },

    paymentMethod: {
      type: String,
      default: "cod",
    },

    totalAmount: {
      type: Number,
      required: true,
    },

    status: {
      type: String,
      default: "Pending", // Pending, Shipped, Delivered
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", orderSchema);
