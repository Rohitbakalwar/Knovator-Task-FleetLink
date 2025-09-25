const vehicle = require("../models/vehicle.model");
const booking = require("../models/booking.model");

const calculateRideDuration = (fromPincode, toPincode) => {
  return Math.abs(parseInt(toPincode) - parseInt(fromPincode)) % 24;
};

// Add New Vehicle
exports.addvehicle = async (req, res) => {
  try {
    const { name, vehicleNo, capacityKg, tyres } = req.body;
    if (!name || !vehicleNo || !capacityKg || !tyres) {
      res.status(400).json({ message: "All fields are required" });
    }

    const Vehicle = await vehicle.create({
      name,
      vehicleNo,
      capacityKg,
      tyres,
    });

    res.status(200).json(Vehicle);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

//Get available vehicles
exports.getAvailableVehicles = async (req, res) => {
  try {
    const { capacityRequired, fromPincode, toPincode, startTime } = req.query;
    if (!capacityRequired || !fromPincode || !toPincode || !startTime) {
      return res.status(400).json({ message: "Missing query parameters" });
    }

    const estimatedRideDurationHours = calculateRideDuration(
      fromPincode,
      toPincode
    );
    const start = new Date(startTime);
    const end = new Date(
      start.getTime() + estimatedRideDurationHours * 60 * 60 * 1000
    );

    const vehicles = await vehicle.find({
      capacityKg: { $gte: capacityRequired },
    });

    const availableVehicles = [];
    for (let v of vehicles) {
      const overlapBooking = await booking.findOne({
        vehicleId: v._id,
        $or: [{ startTime: { $lt: end }, endTime: { $gt: start } }],
      });

      if (!overlapBooking) {
        availableVehicles.push({ ...v._doc, estimatedRideDurationHours });
      }
    }

    res.status(200).json(availableVehicles);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};
