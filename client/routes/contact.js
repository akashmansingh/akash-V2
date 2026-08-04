const express = require("express");
const rateLimit = require("express-rate-limit");
const { sendContactMessage } = require("../controllers/contactController");

const router = express.Router();

// Basic abuse protection: 5 submissions per 15 minutes per IP.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many messages sent. Please try again later." }
});

router.post("/", contactLimiter, sendContactMessage);

module.exports = router;
