import axios from "axios";
import { API_URL } from "../utils/baseUrl";

export const submitContact = async (formData) => {
  const res = await axios.post(`${API_URL}/contact`, formData); // Adjust URL if needed
  return res.data;
};

export const getAllContacts = async () => {
  const res = await axios.get(`${API_URL}/contact`);
  return res.data;
};

export const deleteContact = async (id) => {
  const res = await axios.delete(`${API_URL}/contact/del/${id}`);
  return res.data;
};
