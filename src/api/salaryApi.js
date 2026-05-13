import api from "./axios";

export const createSalary = (data) => api.post("/salary/create", data);
export const getSalaries = () => api.get("/salary/select");
export const getSalaryById = (id) => api.get(`/salary/select/${id}`);
export const deleteSalary = (id) => api.delete(`/salary/delete/${id}`);
export const updateSalary = (id, data) => api.put(`/salary/update/${id}`, data);