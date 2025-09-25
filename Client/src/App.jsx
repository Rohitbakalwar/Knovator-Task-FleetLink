import { Navigate, Route, Router, Routes } from "react-router-dom";
import AddVehicle from "./pages/AddVehicle";
import SearchBook from "./pages/SearchBook";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <>
      <Navbar />
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/search-vehicle" replace />} />
          <Route path="/add-vehicle" element={<AddVehicle />} />
          <Route path="/search-vehicle" element={<SearchBook />} />
        </Routes>
      </div>
    </>
  );
};

export default App;
