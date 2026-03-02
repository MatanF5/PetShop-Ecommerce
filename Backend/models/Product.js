const mongoose = require("mongoose");

/**
 * Mongoose schema for a Product.
 * Defines the structure and types for product data in the database.
 */
const ProductSchema = new mongoose.Schema(
  {
    /**
     * The title or name of the product.
     * @type {string}
     * @required
     * @unique
     */
    title: { type: String, required: true, unique: true },
    /**
     * A detailed description of the product.
     * @type {string}
     * @required
     */
    desc: { type: String, required: true },
    /**
     * The URL or path to the product image.
     * @type {string}
     * @required
     */
    img: { type: String, required: true },
    /**
     * The category or type of the product (e.g., 'electronics', 'clothing').
     * @type {string}
     * @required
     */
    type: { type: String, required: true },
    /**
     * The price of the product.
     * @type {number}
     * @required
     */
    price: { type: Number, required: true },
    /**
     * Indicates whether the product is currently in stock.
     * @type {boolean}
     * @default true
     */
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true } // Adds createdAt and updatedAt fields automatically
);

/**
 * Mongoose model for the Product collection.
 * @typedef {mongoose.Model<Product>} ProductModel
 */
module.exports = mongoose.model("Product", ProductSchema);
