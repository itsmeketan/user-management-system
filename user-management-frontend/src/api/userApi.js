import axios from 'axios';

const BASE_URL = 'http://localhost:3000/users';

export const getUsers = (page = 1, limit = 5) =>
  axios.get(`${BASE_URL}?page=${page}&limit=${limit}`);

export const createUser = (data) => axios.post(BASE_URL, data);

export const updateUser = (id, data) =>
  axios.put(`${BASE_URL}/${id}`, data);

export const deleteUser = (id) =>
  axios.delete(`${BASE_URL}/${id}`);

export const getUserById = (id) =>
  axios.get(`${BASE_URL}/${id}`);
