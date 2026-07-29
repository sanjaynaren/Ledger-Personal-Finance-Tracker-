import api from "./axios";

export const getTransactions = (params) =>
  api.get("/transactions", { params }).then((r) => r.data);

export const getTransaction = (id) => api.get(`/transactions/${id}`).then((r) => r.data);

export const createTransaction = (data) =>
  api.post("/transactions", data).then((r) => r.data);

export const updateTransaction = (id, data) =>
  api.put(`/transactions/${id}`, data).then((r) => r.data);

export const deleteTransaction = (id) =>
  api.delete(`/transactions/${id}`).then((r) => r.data);

export const getSummary = (params) =>
  api.get("/transactions/summary", { params }).then((r) => r.data);
