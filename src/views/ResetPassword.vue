<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-indigo-600 mb-2">Bibliothèque</h1>
        <h2 class="text-2xl font-semibold text-gray-800">Réinitialiser le mot de passe</h2>
      </div>
      <form @submit.prevent="handleResetPassword" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nouveau mot de passe</label>
          <input
            v-model="password"
            type="password"
            required
            minlength="6"
            class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
          <input
            v-model="confirmPassword"
            type="password"
            required
            minlength="6"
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
          {{ loading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe' }}
        </button>
        <div class="text-center mt-4">
          <p class="text-sm text-gray-600">
            <router-link to="/login" class="text-indigo-600 hover:text-indigo-700 font-medium">
              Retour à la connexion
            </router-link>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { authService } from '../services/authService'

export default {
  name: 'ResetPassword',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const password = ref('')
    const confirmPassword = ref('')
    const error = ref('')
    const success = ref('')
    const loading = ref(false)
    const token = ref('')

    onMounted(() => {
      token.value = route.query.token || ''
      if (!token.value) {
        error.value = 'Token de réinitialisation manquant'
      }
    })

    const handleResetPassword = async () => {
      error.value = ''
      success.value = ''

      if (password.value !== confirmPassword.value) {
        error.value = 'Les mots de passe ne correspondent pas'
        return
      }

      if (password.value.length < 6) {
        error.value = 'Le mot de passe doit contenir au moins 6 caractères'
        return
      }

      if (!token.value) {
        error.value = 'Token de réinitialisation manquant'
        return
      }

      loading.value = true
      try {
        await authService.resetPassword(token.value, password.value)
        success.value = 'Mot de passe réinitialisé avec succès. Redirection...'
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      } catch (err) {
        error.value = err.response?.data?.error || 'Erreur lors de la réinitialisation du mot de passe'
      } finally {
        loading.value = false
      }
    }

    return {
      password,
      confirmPassword,
      error,
      success,
      loading,
      handleResetPassword,
    }
  },
}
</script>

