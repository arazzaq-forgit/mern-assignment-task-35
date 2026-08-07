import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api/tasks";

export function getTasks(search) {
  const url = search ? `${API_URL}?search=${encodeURIComponent(search)}` : API_URL;
  return axios.get(url).then((res) => res.data);
}

export function createTask(title, description) {
  return axios.post(API_URL, { title, description }).then((res) => res.data);
}

export function updateTask(id, title, description) {
  return axios.put(`${API_URL}/${id}`, { title, description }).then((res) => res.data);
}

export function updateStatus(id, completed) {
  return axios.patch(`${API_URL}/${id}/status`, { completed }).then((res) => res.data);
}

export function deleteTask(id) {
  return axios.delete(`${API_URL}/${id}`).then((res) => res.data);
}
