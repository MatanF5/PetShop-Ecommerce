const router = require("express").Router();
const KEY = process.env.STRIPE_KEY;

let stripe;
try {
  // Initialize Stripe with the provided key
  stripe = require("stripe")(KEY);
} catch (error) {
  console.error("Failed to initialize Stripe:", error);
  // In a production environment, you might want to handle this more gracefully,
  // perhaps by disabling Stripe-related features or exiting the application.
  // For now, we'll log the error and let subsequent requests fail if stripe is undefined.
}

/**
 * Handles Stripe payment processing.
 * Expects tokenId and amount in the request body.
 */
router.post("/payment", async (req, res) => {
  // Check if Stripe was initialized successfully
  if (!stripe) {
    return res.status(500).json({ message: "Stripe payment service is unavailable. Please try again later." });
  }

  try {
    // Basic input validation to ensure required fields are present
    if (!req.body.tokenId || !req.body.amount) {
      return res.status(400).json({ message: "tokenId and amount are required for payment." });
    }

    // Create a charge using Stripe's API with async/await for cleaner handling
    const charge = await stripe.charges.create({
      source: req.body.tokenId,
      amount: req.body.amount,
      currency: "usd",
      // Optional: Add description or metadata for better tracking in Stripe dashboard
      // description: `Payment for order. User ID: ${req.user ? req.user.id : 'guest'}`, 
      // metadata: { order_id: 'some_order_id' } // Example metadata
    });

    // If the charge is successful, return the charge details
    res.status(200).json(charge);

  } catch (stripeErr) {
    // Log the specific Stripe error for debugging purposes
    console.error("Stripe payment error:", stripeErr);
    // Return a user-friendly error message, including Stripe's message if available
    res.status(500).json({ message: stripeErr.message || "Payment failed due to an internal server error. Please try again." });
  }
});

module.exports = router;
