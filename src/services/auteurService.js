import api from './api'

export const auteurService = {
  async getAll() {
    const response = await api.get('/auteurs')
    return response.data
  },

  async getById(id) {
    const response = await api.get(`/auteurs/${id}`)
    return response.data
  },

  async create(data) {
    const response = await api.post('/auteurs', data)
    return response.data
  },

  async update(id, data) {
    const response = await api.put(`/auteurs/${id}`, data)
    return response.data
  },

  async delete(id) {
    const response = await api.delete(`/auteurs/${id}`)
    return response.data
  },
}

