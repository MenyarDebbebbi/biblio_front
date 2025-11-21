<template>
  <div class="container mx-auto p-6 max-w-7xl">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Categories</h1>
        <p class="text-gray-600">Gérez les catégories de votre bibliothèque</p>
      </div>
      <button @click="showModal = true"
        class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg transform transition-all hover:scale-105 flex items-center space-x-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>Ajouter une catégorie</span>
      </button>
    </div>

    <div v-if="loading" class="text-center py-16">
      <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      <p class="mt-4 text-gray-600">Chargement...</p>
    </div>
    <template v-else>
      <div v-if="error" class="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 shadow-sm">
        <div class="flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd" />
          </svg>
          {{ error }}
        </div>
      </div>
      <div v-if="successMessage"
        class="bg-green-50 border-l-4 border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 shadow-sm">
        <div class="flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd" />
          </svg>
          {{ successMessage }}
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="categorie in categories" :key="categorie.id"
          class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
          <div class="flex items-center space-x-4 mb-4">
            <div class="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-800">{{ categorie.designation }}</h3>
            </div>
          </div>
          <div v-if="authStore.isAdmin || authStore.isSuperAdmin"
            class="mt-4 flex space-x-2 pt-4 border-t border-gray-200">
            <button @click="editCategorie(categorie)"
              class="flex-1 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors font-medium text-sm">
              Modifier
            </button>
            <button v-if="authStore.isSuperAdmin" @click="deleteCategorie(categorie.id)"
              class="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors font-medium text-sm">
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </template>

    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeModal">
      <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">{{ editingCategorie ? 'Modifier' : 'Ajouter' }} une catégorie
          </h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form @submit.prevent="saveCategorie" class="space-y-4">
          <div v-if="error" class="bg-red-50 border-l-4 border-red-400 text-red-700 px-4 py-3 rounded-lg mb-4">
            <div class="flex items-center">
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clip-rule="evenodd" />
              </svg>
              <span class="text-sm">{{ error }}</span>
            </div>
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Désignation</label>
            <input v-model="form.designation" required type="text" placeholder="Entrez la désignation de la catégorie"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div class="flex space-x-3 mt-6 pt-6 border-t border-gray-200">
            <button type="submit" :disabled="!form.designation || form.designation.trim() === ''"
              class="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg transform transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none">
              Enregistrer
            </button>
            <button type="button" @click="closeModal"
              class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { categorieService } from '../services/categorieService'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Categories',
  setup() {
    const authStore = useAuthStore()
    const categories = ref([])
    const loading = ref(false)
    const error = ref('')
    const successMessage = ref('')
    const showModal = ref(false)
    const editingCategorie = ref(null)
    const form = ref({ designation: '' })

    const loadData = async () => {
      loading.value = true
      error.value = ''
      try {
        const data = await categorieService.getAll()
        categories.value = data['hydra:member'] || data
      } catch (err) {
        console.error('Erreur lors du chargement:', err)
        error.value = err.response?.data?.message || err.message || 'Erreur lors du chargement des données'
      } finally {
        loading.value = false
      }
    }

    const editCategorie = (categorie) => {
      editingCategorie.value = categorie
      form.value = { designation: categorie.designation }
      showModal.value = true
    }

    const saveCategorie = async () => {
      try {
        error.value = ''
        successMessage.value = ''

        // Validation côté client
        if (!form.value.designation || form.value.designation.trim() === '') {
          error.value = 'La désignation est obligatoire'
          return
        }

        const payload = {
          designation: form.value.designation.trim()
        }

        if (editingCategorie.value) {
          await categorieService.update(editingCategorie.value.id, payload)
          successMessage.value = 'Catégorie modifiée avec succès'
        } else {
          await categorieService.create(payload)
          successMessage.value = 'Catégorie ajoutée avec succès'
        }
        closeModal()
        await loadData()
        setTimeout(() => {
          successMessage.value = ''
        }, 3000)
      } catch (err) {
        console.error('Erreur lors de l\'enregistrement:', err)
        console.error('Response data:', err.response?.data)

        const errorData = err.response?.data

        if (errorData?.['hydra:description']) {
          error.value = errorData['hydra:description']
        } else if (errorData?.['hydra:title']) {
          error.value = errorData['hydra:title']
        } else if (errorData?.violations && Array.isArray(errorData.violations)) {
          error.value = errorData.violations.map(v => `${v.propertyPath}: ${v.message}`).join(', ')
        } else if (errorData?.message) {
          error.value = errorData.message
        } else if (err.response?.status === 403) {
          error.value = 'Vous n\'avez pas les permissions nécessaires pour effectuer cette action'
        } else if (err.response?.status === 401) {
          error.value = 'Vous devez être connecté pour effectuer cette action'
        } else {
          error.value = err.message || 'Erreur lors de l\'enregistrement. Veuillez réessayer.'
        }
      }
    }

    const deleteCategorie = async (id) => {
      if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
        try {
          await categorieService.delete(id)
          await loadData()
        } catch (err) {
          error.value = 'Erreur lors de la suppression'
        }
      }
    }

    const closeModal = () => {
      showModal.value = false
      editingCategorie.value = null
      form.value = { designation: '' }
      error.value = ''
      successMessage.value = ''
    }

    onMounted(loadData)

    return {
      authStore,
      categories,
      loading,
      error,
      successMessage,
      showModal,
      editingCategorie,
      form,
      editCategorie,
      saveCategorie,
      deleteCategorie,
      closeModal,
    }
  },
}
</script>
