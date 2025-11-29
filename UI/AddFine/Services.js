import axios from "axios";
import { API_URL } from "../Common/Constants";

export const getViolaterDetails = (params) =>
  axios.get(`${API_URL}/user/get-user`, { params });

export const saveFineDetails = (data) => axios.post(`${API_URL}/fines`, data);
