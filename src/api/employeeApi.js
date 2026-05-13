import api from "./axios";

// CREATE
export const createEmployee = (data) => api.post("/employee/create", data);

// GET ALL
export const getEmployees = () => api.get("/employee/select");

// DELETE
export const deleteEmployee = (id) => api.delete(`/employee/delete/${id}`);

// UPDATE
export const updateEmployee = (id, data) =>
  api.put(`/employee/update/${id}`, data);

export const getEmployeeById = (id) =>
  api.get(`/employee/select/${id}`);

