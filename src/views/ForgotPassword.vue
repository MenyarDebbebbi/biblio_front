<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-indigo-600 mb-2">Bibliothèque</h1>
        <h2 class="text-2xl font-semibold text-gray-800">Mot de passe oublié</h2>
      </div>
      <form @submit.prevent="handleForgotPassword" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            v-model="email"
            type="email"
            required
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
          {{ error }}
        </div>
        <div v-if="success" class="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm">
          {{ success }}
        </div>
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all hover:scale-105 shadow-lg"
        >
          {{ loading ? 'Envoi...' : 'Envoyer le lien de réinitialisation' }}
        </button>
        <div class="text-center mt-4">
          <p class="text-sm text-gray-600">
            Vous vous souvenez de votre mot de passe ?
            <router-link to="/login" class="text-indigo-600 hover:text-indigo-700 font-medium">
              Se connecter
            </router-link>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { authService } from '../services/authService'

export default {
  name: 'ForgotPassword',
  setup() {
    const email = ref('')
    const error = ref('')
    const success = ref('')
    const loading = ref(false)

    const handleForgotPassword = async () => {
      error.value = ''
      success.value = ''
      loading.value = true
      try {
        await authService.forgotPassword(email.value)
        success.value = 'Si cet email existe, un lien de réinitialisation a été envoyé.'
      } catch (err) {
        error.value = err.response?.data?.error || 'Erreur lors de l\'envoi de l\'email'
      } finally {
        loading.value = false
      }
    }

    return {
      email,
      error,
      success,
      loading,
      handleForgotPassword,
    }
  },
}
</script>

