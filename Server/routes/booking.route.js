const express = require("express");
const { createBooking } = require("../controllers/booking.Controller");
const router = express.Router();

// Import the booking controller
router.post("/",createBooking);

module.exports = router;