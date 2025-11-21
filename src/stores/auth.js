import { defineStore } from 'pinia'
import { authService } from '../services/authService'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: authService.getCurrentUser(),
    token: authService.getToken(),
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isSuperAdmin: (state) => state.user?.roles?.includes('ROLE_SUPER_ADMIN') || false,
    isAdmin: (state) => state.user?.roles?.includes('ROLE_ADMIN') || false,
    isUser: (state) => state.user?.roles?.includes('ROLE_USER') || false,
  },

  actions: {
    async login(email, password) {
      try {
        const data = await authService.login(email, password)
        this.user = data.user
        this.token = data.token
        return data
      } catch (error) {
        throw error
      }
    },

    logout() {
      authService.logout()
      this.user = null
      this.token = null
    },

    setUser(user) {
      this.user = user
      localStorage.setItem('user', JSON.stringify(user))
    },
  },
})

