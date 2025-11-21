<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md transform transition-all">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-indigo-600 mb-2">Bibliothèque</h1>
        <h2 class="text-2xl font-semibold text-gray-800">Connexion</h2>
      </div>
            <form @submit.prevent="handleLogin" class="space-y-4">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input v-model="email" type="email" required
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
                    <input v-model="password" type="password" required
                        class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div v-if="error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">{{ error }}</div>
                <button type="submit" :disabled="loading"
                    class="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transform transition-all hover:scale-105 shadow-lg">
                    {{ loading ? 'Connexion...' : 'Se connecter' }}
                </button>
                <div class="text-center mt-4 space-y-2">
                    <p class="text-sm text-gray-600">
                        Vous n'avez pas de compte ?
                        <router-link to="/register" class="text-indigo-600 hover:text-indigo-700 font-medium">
                            S'inscrire
                        </router-link>
                    </p>
                    <p class="text-sm text-gray-600">
                        <router-link to="/forgot-password" class="text-indigo-600 hover:text-indigo-700 font-medium">
                            Mot de passe oublié ?
                        </router-link>
                    </p>
                </div>
            </form>
        </div>
    </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

export default {
    name: 'Login',
    setup() {
        const router = useRouter()
        const authStore = useAuthStore()
        const email = ref('')
        const password = ref('')
        const error = ref('')
        const loading = ref(false)

        const handleLogin = async () => {
            error.value = ''
            loading.value = true
            try {
                await authStore.login(email.value, password.value)
                router.push('/')
            } catch (err) {
                error.value = err.response?.data?.error || 'Erreur de connexion'
            } finally {
                loading.value = false
            }
        }

        return {
            email,
            password,
            error,
            loading,
            handleLogin,
        }
    },
}
</script>
