import axios from "axios";
import { API_URL } from "../Common/Constants";

export const getAllPayments = (params) =>
  axios.get(`${API_URL}/fines/pay`, { params });
