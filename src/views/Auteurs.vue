<template>
  <div class="container mx-auto p-6 max-w-7xl">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Auteurs</h1>
        <p class="text-gray-600">Gérez les auteurs de votre bibliothèque</p>
      </div>
      <button
        @click="showModal = true"
        class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg transform transition-all hover:scale-105 flex items-center space-x-2"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>Ajouter un auteur</span>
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
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
          </svg>
          {{ error }}
        </div>
      </div>
      <div v-if="successMessage" class="bg-green-50 border-l-4 border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 shadow-sm">
        <div class="flex items-center">
          <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          {{ successMessage }}
        </div>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div v-for="auteur in auteurs" :key="auteur.id" class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
          <div class="flex items-center space-x-4 mb-4">
            <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
              <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <div>
              <h3 class="text-xl font-semibold text-gray-800">{{ auteur.nom }} {{ auteur.prenom }}</h3>
            </div>
          </div>
          <div v-if="authStore.isAdmin || authStore.isSuperAdmin" class="mt-4 flex space-x-2 pt-4 border-t border-gray-200">
            <button @click="editAuteur(auteur)" class="flex-1 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors font-medium text-sm">
              Modifier
            </button>
            <button v-if="authStore.isSuperAdmin" @click="deleteAuteur(auteur.id)" class="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors font-medium text-sm">
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </template>

    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeModal">
      <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">{{ editingAuteur ? 'Modifier' : 'Ajouter' }} un auteur</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form @submit.prevent="saveAuteur" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Nom</label>
            <input v-model="form.nom" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Prénom</label>
            <input v-model="form.prenom" required class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
          </div>
          <div class="flex space-x-3 mt-6 pt-6 border-t border-gray-200">
            <button type="submit" class="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg transform transition-all hover:scale-105">
              Enregistrer
            </button>
            <button type="button" @click="closeModal" class="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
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
import { auteurService } from '../services/auteurService'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Auteurs',
  setup() {
    const authStore = useAuthStore()
    const auteurs = ref([])
    const loading = ref(false)
    const error = ref('')
    const successMessage = ref('')
    const showModal = ref(false)
    const editingAuteur = ref(null)
    const form = ref({ nom: '', prenom: '' })

    const loadData = async () => {
      loading.value = true
      error.value = ''
      try {
        const data = await auteurService.getAll()
        auteurs.value = data['hydra:member'] || data
      } catch (err) {
        console.error('Erreur lors du chargement:', err)
        error.value = err.response?.data?.message || err.message || 'Erreur lors du chargement des données'
      } finally {
        loading.value = false
      }
    }

    const editAuteur = (auteur) => {
      editingAuteur.value = auteur
      form.value = { nom: auteur.nom, prenom: auteur.prenom }
      showModal.value = true
    }

    const saveAuteur = async () => {
      try {
        error.value = ''
        successMessage.value = ''
        if (editingAuteur.value) {
          await auteurService.update(editingAuteur.value.id, form.value)
          successMessage.value = 'Auteur modifié avec succès'
        } else {
          await auteurService.create(form.value)
          successMessage.value = 'Auteur ajouté avec succès'
        }
        closeModal()
        await loadData()
        setTimeout(() => {
          successMessage.value = ''
        }, 3000)
      } catch (err) {
        console.error('Erreur lors de l\'enregistrement:', err)
        const errorData = err.response?.data
        if (errorData?.['hydra:description']) {
          error.value = errorData['hydra:description']
        } else if (errorData?.violations) {
          error.value = errorData.violations.map(v => v.message).join(', ')
        } else {
          error.value = err.message || 'Erreur lors de l\'enregistrement'
        }
      }
    }

    const deleteAuteur = async (id) => {
      if (confirm('Êtes-vous sûr de vouloir supprimer cet auteur ?')) {
        try {
          await auteurService.delete(id)
          await loadData()
        } catch (err) {
          error.value = 'Erreur lors de la suppression'
        }
      }
    }

    const closeModal = () => {
      showModal.value = false
      editingAuteur.value = null
      form.value = { nom: '', prenom: '' }
    }

    onMounted(loadData)

    return {
      authStore,
      auteurs,
      loading,
      error,
      successMessage,
      showModal,
      editingAuteur,
      form,
      editAuteur,
      saveAuteur,
      deleteAuteur,
      closeModal,
    }
  },
}
</script>
