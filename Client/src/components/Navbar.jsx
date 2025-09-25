import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-blue-600 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-white text-xl font-bold">Vehicle Booking</h1>

        <div className="flex space-x-6">
          <Link
            to="/add-vehicle"
            className="text-white hover:text-yellow-300 transition"
          >
            Add Vehicle
          </Link>
          <Link
            to="/search-vehicle"
            className="text-white hover:text-yellow-300 transition"
          >
            Find Vehicle
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
