import axios from "axios";
import { API_BASE_URL } from "../config";

const TAG_URL = `${API_BASE_URL}/tag`;

export const getTags = async () => {
  try {
    const token = localStorage.getItem("authToken");
    const response = await axios.get(`${TAG_URL}/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.result;
  } catch (error) {
    console.log(error);
    throw new Error(error.response?.data?.result || "Sign Up failed");
  }
};
