import React, { useState } from "react";
import { searchVehicles } from "../api/vehicleApi";
import Loader from "../components/Loader";
import { createBooking } from "../api/bookingApi";

const SearchBook = () => {
  const [capacityRequired, setCapacityRequired] = useState("");
  const [fromPincode, setFromPincode] = useState("");
  const [toPincode, setToPincode] = useState("");
  const [startTime, setStartTime] = useState("");

  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const searchParams = {
        capacityRequired,
        fromPincode,
        toPincode,
        startTime,
      };
      const data = await searchVehicles(searchParams);
      setVehicles(data || []);
      setMessage(data.length ? "" : "No vehicles available");
      console.log("Fetched vehicles:", data);
    } catch (error) {
      setMessage("Error fetching vehicles: " + error.message);
      console.error("Error fetching vehicles:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Booking function
  const handleBooking = async (vehicleId) => {
    setLoading(true);
    try {
      const bookingData = {
        vehicleId,
        fromPincode,
        customerId: "6701c9b7e3c8b9e5d1234567",
        toPincode,
        startTime: new Date(startTime).toISOString(),
      };
      console.log("Booking payload:", bookingData);
      const response = await createBooking(bookingData);
      alert("Booking successful! Booking ID: " + response._id);
    } catch (error) {
      console.error("Booking failed:", error.response?.data || error.message);
      alert(
        "Booking failed: " + (error.response?.data?.message || error.message)
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Search & Book Vehicle
      </h2>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="space-y-4 mb-6">
        <div>
          <label className="block mb-1 font-medium">
            Capacity Required (Kg)
          </label>
          <input
            type="number"
            value={capacityRequired}
            onChange={(e) => setCapacityRequired(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">From Pincode</label>
          <input
            type="text"
            value={fromPincode}
            onChange={(e) => setFromPincode(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">To Pincode</label>
          <input
            type="text"
            value={toPincode}
            onChange={(e) => setToPincode(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Start Time</label>
          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
        >
          Search Availability
        </button>
      </form>

      {loading && <Loader />}
      {message && <p className="text-center mb-4">{message}</p>}

      {/* Vehicle List */}
      {vehicles.length > 0 && (
        <div className="space-y-4">
          {vehicles.map((v) => (
            <div
              key={v._id}
              className="p-4 border rounded-md flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{v.name}</p>
                <p>
                  Capacity: {v.capacityKg} Kg | Tyres: {v.tyres}
                </p>
                <p>
                  Estimated Duration: {v.estimatedRideDurationHours || "N/A"}{" "}
                  hrs
                </p>
              </div>
              <button
                onClick={() => handleBooking(v._id)}
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition duration-200"
              >
                Book Now
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBook;
