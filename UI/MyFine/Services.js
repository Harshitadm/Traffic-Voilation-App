import axios from "axios";
import { API_URL } from "../Common/Constants";

export const getAllFines = (params) =>
  axios.get(`${API_URL}/fines`, { params });

export const makePayment = (data) => axios.post(`${API_URL}/fines/pay`, data);
