import axios from "axios";
import { API_URL } from "../Common/Constants";

export const updateDocument = (data) =>
  axios.post(`${API_URL}/user/document`, data);
