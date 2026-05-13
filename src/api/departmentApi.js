import api from "./axios";

export const createDepartment = (data) => api.post("/departement/create", data);
export const getDepartments = () => api.get("/departement/select");
export const getDepartmentById = (id) => api.get(`/departement/select/${id}`);
export const deleteDepartment = (id) => api.delete(`/departement/delete/${id}`);
export const updateDepartment = (id, data) =>
  api.put(`/departement/update/${id}`, data);