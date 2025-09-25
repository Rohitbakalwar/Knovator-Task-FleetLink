import API from "./axios";

export const createBooking = async (bookingData) => {
  const res = await API.post("/booking", bookingData);
  return res.data;
}