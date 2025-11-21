import api from './api'

export const livreService = {
  async getAll() {
    const response = await api.get('/livres')
    return response.data
  },

  async getById(id) {
    const response = await api.get(`/livres/${id}`)
    return response.data
  },

  async create(data) {
    const response = await api.post('/livres', data)
    return response.data
  },

  async update(id, data) {
    const response = await api.put(`/livres/${id}`, data)
    return response.data
  },

  async delete(id) {
    const response = await api.delete(`/livres/${id}`)
    return response.data
  },
}

