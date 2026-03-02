const mongoose = require("mongoose");

/**
 * Mongoose schema for an Order.
 * Represents a customer's order placed on the platform.
 */
const OrderSchema = new mongoose.Schema(
  {
    /**
     * The ID of the user who placed the order.
     * @type {string}
     * @required
     */
    userId: { type: String, required: true },
    /**
     * An array of products included in the order.
     * @type {Array<object>}
     */
    products: [
      {
        /**
         * The ID of the product.
         * Note: This is currently stored as a string, consider using ObjectId if referencing the Product model directly is desired.
         * @type {string}
         */
        productId: {
          type: String,
        },
        /**
         * The quantity of this product in the order.
         * @type {number}
         * @default 1
         */
        quantity: {
          type: Number,
          default: 1,
        },
      },
    ],
    /**
     * The total amount of the order.
     * @type {number}
     * @required
     */
    amount: { type: Number, required: true },
    /**
     * The shipping address for the order.
     * @type {object}
     * @required
     */
    address: { type: Object, required: true },
    /**
     * The current status of the order (e.g., 'pending', 'shipped', 'delivered').
     * @type {string}
     * @default 'pending'
     */
    status: { type: String, default: "pending" },
  },
  { timestamps: true } // Adds createdAt and updatedAt fields automatically
);

/**
 * Mongoose model for the Order collection.
 * @typedef {mongoose.Model<Order>} OrderModel
 */
module.exports = mongoose.model("Order", OrderSchema);
