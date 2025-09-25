const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const morgan = require("morgan");
const cors = require("cors");
const connectDB = require("./config/db");
const vehicleRoutes = require("./routes/vehicle.route");
const bookingRoutes = require("./routes/booking.route");
const app = express();

connectDB();
app.use(morgan("tiny"));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true, 
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Importing Routes
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/booking",bookingRoutes);

app.get("/", (req, res) => {
  res.send("API is running....");
});

module.exports = app;
