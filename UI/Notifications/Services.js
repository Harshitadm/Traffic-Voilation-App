import axios from "axios";
import { API_URL } from "../Common/Constants";

export const sendOverdueNotifications = (params) =>
  axios.get(`${API_URL}/fines/reminder`, { params });

export const sendCommonNotifications = (data) =>
  axios.post(`${API_URL}/fines/notify`, data);

export const getDueDays = () => axios.get(`${API_URL}/fines/get-due-days`);

export const setDueDays = (params) =>
  axios.get(`${API_URL}/fines/set-due-days`, { params });
