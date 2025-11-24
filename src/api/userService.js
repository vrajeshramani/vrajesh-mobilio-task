import axiosClient from "./axiosClient";

export const fetchUsers = async () => {
  const res = await axiosClient.get('/users');
  return res.data;
}