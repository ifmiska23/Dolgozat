import axios from "axios";

const API_URL = "http://localhost:3000/api/todos";

export const getAll = () => axios.get(API_URL);
export const getById = (id) => axios.get(`${API_URL}/${id}`);
export const createTodo = (todo) => axios.post(API_URL, todo);
export const updateTodo = (id, priority) =>
  axios.put(`${API_URL}/${id}`, { priority });
export const deleteTodo = (id) =>
  axios.delete(`${API_URL}/${id}`);