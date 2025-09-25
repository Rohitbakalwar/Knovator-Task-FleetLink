const booking = require("../models/booking.model");
const vehicle = require("../models/vehicle.model");

const calculateRideDuration = (fromPincode, toPincode) => {
  return Math.abs(parseInt(toPincode) - parseInt(fromPincode)) % 24;
};

// Create a new booking
exports.createBooking = async (req, res) => {
  try {
    const { vehicleId, fromPincode, toPincode, startTime, customerId } =
      req.body;
    if (!vehicleId || !customerId || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const Vehicle = await vehicle.findById(vehicleId);
    if (!Vehicle) {
      return res.status(404).json({ message: "Vehicle not found" });
    }

    const estimatedRideDurationHours = calculateRideDuration(
      fromPincode,
      toPincode
    );
    const start = new Date(startTime);
    const end = new Date(
      start.getTime() + estimatedRideDurationHours * 60 * 60 * 1000
    );

    const overlapBooking = await booking.findOne({
      vehicleId: vehicleId,
      $or: [{ startTime: { $lt: end }, endTime: { $gt: start } }],
    });

    if (overlapBooking) {
      return res
        .status(409)
        .json({ message: "Vehicle already booked in this slot" });
    }

    const Booking = await booking.create({
      vehicleId,
      customerId,
      fromPincode,
      toPincode,
      startTime: start,
      endTime: end,
    });

    res.status(201).json(Booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
