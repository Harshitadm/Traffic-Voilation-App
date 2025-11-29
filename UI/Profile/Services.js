import axios from "axios";
import { API_URL } from "../Common/Constants";

export const resetUserPassword = async (data) => {
  return axios.post(`${API_URL}/profile/reset`, data);
};
