import axios from "axios";
import { API_BASE_URL } from "../config";

const STATISTICS_URL = `${API_BASE_URL}/stats`;
export const getContents = async () => {
  try {
    const token = localStorage.getItem("authToken");
    const response = await axios.get(`${STATISTICS_URL}/summary/`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.result;
  } catch (error) {
    console.log(error);
    throw Error(error.response?.data?.result || "Get Statistics Failed");
  }
};
