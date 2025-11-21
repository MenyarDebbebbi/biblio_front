<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-indigo-600 mb-2">Bibliothèque</h1>
        <h2 class="text-2xl font-semibold text-gray-800">Inscription</h2>
        <p class="text-gray-600 text-sm mt-2">Créez votre compte pour accéder à la bibliothèque</p>
      </div>
      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input 
            v-model="email" 
            type="email" 
            required
            placeholder="votre@email.com"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
          <input 
            v-model="password" 
            type="password" 
            required
            placeholder="Minimum 6 caractères"
            minlength="6"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Confirmer le mot de passe</label>
          <input 
            v-model="confirmPassword" 
            type="password" 
            required
            placeholder="Répétez le mot de passe"
            minlength="6"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" 
          />
        </div>
        <div v-if="error" class="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm">
          <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            {{ error }}
          </div>
        </div>
        <div v-if="successMessage" class="bg-green-50 border-l-4 border-green-400 text-green-700 px-4 py-3 rounded-lg text-sm">
          <div class="flex items-center">
            <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            {{ successMessage }}
          </div>
        </div>
        <button 
          type="submit" 
          :disabled="loading || !isFormValid"
          class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all hover:scale-105 shadow-lg"
        >
          {{ loading ? 'Inscription en cours...' : 'S\'inscrire' }}
        </button>
        <div class="text-center mt-4">
          <p class="text-sm text-gray-600">
            Vous avez déjà un compte ?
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
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { authService } from '../services/authService'

export default {
  name: 'Register',
  setup() {
    const router = useRouter()
    const authStore = useAuthStore()
    const email = ref('')
    const password = ref('')
    const confirmPassword = ref('')
    const error = ref('')
    const successMessage = ref('')
    const loading = ref(false)

    const isFormValid = computed(() => {
      return email.value && 
             password.value.length >= 6 && 
             confirmPassword.value.length >= 6 &&
             password.value === confirmPassword.value
    })

    const handleRegister = async () => {
      error.value = ''
      successMessage.value = ''

      // Validation côté client
      if (password.value.length < 6) {
        error.value = 'Le mot de passe doit contenir au moins 6 caractères'
        return
      }

      if (password.value !== confirmPassword.value) {
        error.value = 'Les mots de passe ne correspondent pas'
        return
      }

      loading.value = true
      try {
        await authService.register(email.value, password.value)
        successMessage.value = 'Inscription réussie ! Redirection...'
        
        // Connecter automatiquement l'utilisateur après l'inscription
        await authStore.login(email.value, password.value)
        
        setTimeout(() => {
          router.push('/')
        }, 1500)
      } catch (err) {
        console.error('Erreur lors de l\'inscription:', err)
        error.value = err.response?.data?.error || err.message || 'Erreur lors de l\'inscription'
      } finally {
        loading.value = false
      }
    }

    return {
      email,
      password,
      confirmPassword,
      error,
      successMessage,
      loading,
      isFormValid,
      handleRegister,
    }
  },
}
</script>

