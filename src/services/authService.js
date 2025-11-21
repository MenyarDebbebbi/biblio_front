import api from "./api";

export const authService = {
  async register(email, password) {
    const response = await api.post("/register", { email, password });
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        return { token: response.data.token, user: response.data.user };
      }
    }
    return response.data;
  },

  async login(email, password) {
    const response = await api.post("/login_check", { email, password });
    if (response.data.token) {
      localStorage.setItem("token", response.data.token);
      // Le backend retourne déjà les données utilisateur dans la réponse
      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user));
        return { token: response.data.token, user: response.data.user };
      }
      // Fallback: essayer d'obtenir les données via /me si disponibles
      try {
        const userResponse = await api.get("/me");
        localStorage.setItem("user", JSON.stringify(userResponse.data));
        return { token: response.data.token, user: userResponse.data };
      } catch (err) {
        console.warn("Impossible d'obtenir les données utilisateur via /me:", err);
        // Retourner au moins le token même si on n'a pas les données utilisateur
        return { token: response.data.token, user: null };
      }
    }
    return response.data;
  },

  async logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  },

  getCurrentUser() {
    const userStr = localStorage.getItem("user");
    return userStr ? JSON.parse(userStr) : null;
  },

  getToken() {
    return localStorage.getItem("token");
  },

  isAuthenticated() {
    return !!localStorage.getItem("token");
  },

  hasRole(role) {
    const user = this.getCurrentUser();
    if (!user) return false;
    return user.roles?.includes(role) || false;
  },

  async forgotPassword(email) {
    const response = await api.post("/forgot-password", { email });
    return response.data;
  },

  async resetPassword(token, password) {
    const response = await api.post("/reset-password", { token, password });
    return response.data;
  },
};
