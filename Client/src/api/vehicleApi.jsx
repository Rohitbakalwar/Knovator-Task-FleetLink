import API from "./axios";

export const addVehicle = async (vehicleData) => {
  const res = await API.post("/vehicles/add", vehicleData);
  return res.data;
};

export const searchVehicles = async (searchParams) => {
  const query = new URLSearchParams(searchParams).toString();
  const res = await API.get(`/vehicles/available?${query}`);
  return res.data;
};
