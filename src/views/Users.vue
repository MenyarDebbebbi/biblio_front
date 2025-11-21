<template>
  <div class="container mx-auto p-6">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Utilisateurs</h1>
      <button @click="showModal = true" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Ajouter un utilisateur</button>
    </div>

    <div v-if="loading" class="text-center py-8">Chargement...</div>
    <div v-else-if="error" class="text-red-600 py-4">{{ error }}</div>
    <div v-else class="overflow-x-auto">
      <table class="min-w-full bg-white rounded-lg shadow-md">
        <thead class="bg-gray-800 text-white">
          <tr>
            <th class="px-4 py-2">ID</th>
            <th class="px-4 py-2">Email</th>
            <th class="px-4 py-2">Rôles</th>
            <th class="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id" class="border-b">
            <td class="px-4 py-2">{{ user.id }}</td>
            <td class="px-4 py-2">{{ user.email }}</td>
            <td class="px-4 py-2">{{ user.roles?.join(', ') }}</td>
            <td class="px-4 py-2">
              <button @click="editUser(user)" class="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700 mr-2">Modifier</button>
              <button @click="deleteUser(user.id)" class="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div class="bg-white p-6 rounded-lg w-full max-w-md">
        <h2 class="text-2xl font-bold mb-4">{{ editingUser ? 'Modifier' : 'Ajouter' }} un utilisateur</h2>
        <form @submit.prevent="saveUser" class="space-y-4">
          <div v-if="error" class="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded-lg text-sm">
            <div class="flex items-center">
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
              </svg>
              {{ error }}
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Email</label>
            <input v-model="form.email" type="email" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">
              Mot de passe
              <span v-if="editingUser" class="text-gray-500 text-xs">(laisser vide pour ne pas modifier)</span>
            </label>
            <input v-model="form.password" type="password" :required="!editingUser" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
          </div>
          <div>
            <label class="block text-sm font-medium mb-1">Rôles (séparés par des virgules)</label>
            <input v-model="form.roles" placeholder="ROLE_ADMIN, ROLE_SUPER_ADMIN" class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <p class="text-xs text-gray-500 mt-1">ROLE_USER est ajouté automatiquement</p>
          </div>
          <div class="flex space-x-2">
            <button type="submit" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Enregistrer</button>
            <button type="button" @click="closeModal" class="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700">Annuler</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import api from '../services/api'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Users',
  setup() {
    const authStore = useAuthStore()
    const users = ref([])
    const loading = ref(false)
    const error = ref('')
    const showModal = ref(false)
    const editingUser = ref(null)
    const form = ref({ email: '', password: '', roles: '' })

    const loadData = async () => {
      loading.value = true
      error.value = ''
      try {
        const response = await api.get('/users')
        users.value = response.data['hydra:member'] || response.data
      } catch (err) {
        error.value = 'Erreur lors du chargement des données'
      } finally {
        loading.value = false
      }
    }

    const editUser = (user) => {
      editingUser.value = user
      form.value = {
        email: user.email,
        password: '',
        roles: user.roles?.filter(r => r !== 'ROLE_USER').join(', ') || '',
      }
      showModal.value = true
    }

    const saveUser = async () => {
      try {
        error.value = ''
        const data = {
          email: form.value.email,
          roles: form.value.roles ? form.value.roles.split(',').map(r => r.trim()).filter(r => r) : [],
        }
        
        // Le mot de passe n'est requis que lors de la création
        if (!editingUser.value && !form.value.password) {
          error.value = 'Le mot de passe est requis pour créer un utilisateur'
          return
        }
        
        if (form.value.password) {
          data.password = form.value.password
        }
        
        if (editingUser.value) {
          await api.put(`/users/${editingUser.value.id}`, data)
        } else {
          await api.post('/users', data)
        }
        closeModal()
        loadData()
      } catch (err) {
        console.error('Erreur lors de l\'enregistrement:', err)
        const errorData = err.response?.data
        if (errorData?.detail) {
          error.value = errorData.detail
        } else if (errorData?.['hydra:description']) {
          error.value = errorData['hydra:description']
        } else if (errorData?.message) {
          error.value = errorData.message
        } else {
          error.value = err.message || 'Erreur lors de l\'enregistrement'
        }
      }
    }

    const deleteUser = async (id) => {
      if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
        try {
          await api.delete(`/users/${id}`)
          loadData()
        } catch (err) {
          error.value = 'Erreur lors de la suppression'
        }
      }
    }

    const closeModal = () => {
      showModal.value = false
      editingUser.value = null
      form.value = { email: '', password: '', roles: '' }
    }

    onMounted(loadData)

    return {
      authStore,
      users,
      loading,
      error,
      showModal,
      editingUser,
      form,
      editUser,
      saveUser,
      deleteUser,
      closeModal,
    }
  },
}
</script>

