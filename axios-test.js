const axios = require("axios");

const API_URL = "http://192.168.56.1:8000/api/coordinates";

export const sendLocation = async (userId, lat, lon) => {
  try {
    const res = await axios.post(API_URL, {
      user_id: userId,
      latitude: lat,
      longitude: lon
    });

    console.log("Saved:", res.data);
  } catch (e) {
    console.error("Tracker error:", e.response?.data || e.message);
  }
};
