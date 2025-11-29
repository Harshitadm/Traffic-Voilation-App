import axios from "axios";
import { API_URL } from "../Common/Constants";

export const registerUser = async (data) => {
  return axios.post(`${API_URL}/user/register`, data);
};

export const loginUser = async (data) => {
  return axios.post(`${API_URL}/user/login`, data);
};
