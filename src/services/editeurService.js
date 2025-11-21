import api from "./api";

export const editeurService = {
  async getAll() {
    const response = await api.get("/editeurs");
    return response.data;
  },

  async getById(id) {
    const response = await api.get(`/editeurs/${id}`);
    return response.data;
  },

  async create(data) {
    const response = await api.post("/editeurs", data);
    return response.data;
  },

  async update(id, data) {
    const response = await api.put(`/editeurs/${id}`, data);
    return response.data;
  },

  async delete(id) {
    const response = await api.delete(`/editeurs/${id}`);
    return response.data;
  },
};
