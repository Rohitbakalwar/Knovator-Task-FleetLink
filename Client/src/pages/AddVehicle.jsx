import React, { useState } from "react";
import axios from "axios";
import { addVehicle } from "../api/vehicleApi";
import Loader from "../components/Loader";

const AddVehicle = () => {
  const [name, setName] = useState("");
  const [vehicleNo, setVehicleNo] = useState("");
  const [capacityKg, setCapacityKg] = useState("");
  const [tyres, setTyres] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Adding vehicle...");
    setLoading(true);
    setMessage("");
    try {
      const res = await addVehicle({ name, vehicleNo, capacityKg, tyres });
      if (res._id) {
        setMessage("Vehicle added successfully!");
        setName("");
        setVehicleNo("");
        setCapacityKg("");
        setTyres("");
        setLoading(false);
      } else {
        setMessage(
          "Failed to add vehicle. Please try again." +
            "Error:" +
            (res.message || "Something went wrong")
        );

        setLoading(false);
      }
    } catch (error) {
      setMessage(
        "server error. Please try again." +
          "Error:" +
          (error.message || "Something went wrong")
      );

      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Add Vehicle</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Vehicle Name</label>
          <input
            type="text"
            placeholder="Tata Truck"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Vehicle Number</label>
          <input
            type="text"
            placeholder="MP05MD4567"
            value={vehicleNo}
            onChange={(e) => setVehicleNo(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Capacity (Kg)</label>
          <input
            type="number"
            placeholder="10000"
            value={capacityKg}
            onChange={(e) => setCapacityKg(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Tyres</label>
          <input
            type="number"
            placeholder="4"
            value={tyres}
            onChange={(e) => setTyres(e.target.value)}
            required
            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring focus:ring-blue-300"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-200"
        >
          Add Vehicle
        </button>
      </form>
      {loading && <Loader />}
      {message && <p className="mt-4 text-center">{message}</p>}
    </div>
  );
};

export default AddVehicle;
