const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    vehicleNo: {
      type: String,
      required: true,
      unique: true, 
      trim: true,
      uppercase: true,
    },
    capacityKg: {
      type: Number,
      required: true,
    },
    tyres: {
      type: Number,
      required: true,

    },
  },
  {
    timestamps: true,
  }
);

const vehicleModel = mongoose.model("Vehicle", vehicleSchema);
module.exports = vehicleModel;