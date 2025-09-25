const express = require("express");
const {
  getAvailableVehicles,
  addvehicle,
} = require("../controllers/vehicle.Controller");
const router = express.Router();

// route for Add New Vehicle
router.post("/add", addvehicle);
router.get("/available", getAvailableVehicles);

module.exports = router;
