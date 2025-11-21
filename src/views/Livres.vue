<template>
  <div class="container mx-auto p-6 max-w-7xl">
    <div class="flex justify-between items-center mb-8">
      <div>
        <h1 class="text-4xl font-bold text-gray-800 mb-2">Livres</h1>
        <p class="text-gray-600">Gérez votre collection de livres</p>
      </div>
      <button v-if="authStore.isAdmin || authStore.isSuperAdmin" @click="showModal = true"
        class="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg transform transition-all hover:scale-105 flex items-center space-x-2">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
        <span>Ajouter un livre</span>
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
        <div v-for="livre in livres" :key="livre.id"
          class="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all border border-gray-100">
          <h3 class="text-xl font-semibold mb-3 text-gray-800">{{ livre.titre }}</h3>
          <div class="space-y-2 mb-4">
            <p class="text-gray-600 text-sm flex items-center">
              <svg class="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span class="font-medium">Auteur:</span> {{ livre.auteur?.nom }} {{ livre.auteur?.prenom }}
            </p>
            <p class="text-gray-600 text-sm flex items-center">
              <svg class="w-4 h-4 mr-2 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
              <span class="font-medium">Catégorie:</span> {{ livre.categorie?.designation }}
            </p>
            <p class="text-gray-600 text-sm flex items-center">
              <svg class="w-4 h-4 mr-2 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span class="font-medium">Éditeur:</span> {{ livre.editeur?.nom }}
            </p>
            <p class="text-gray-600 text-sm flex items-center">
              <svg class="w-4 h-4 mr-2 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
              <span class="font-medium">Quantité:</span> {{ livre.qte }}
            </p>
          </div>
          <div v-if="authStore.isAdmin || authStore.isSuperAdmin"
            class="mt-4 flex space-x-2 pt-4 border-t border-gray-200">
            <button @click="editLivre(livre)"
              class="flex-1 bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors font-medium text-sm">
              Modifier
            </button>
            <button v-if="authStore.isSuperAdmin" @click="deleteLivre(livre.id)"
              class="flex-1 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors font-medium text-sm">
              Supprimer
            </button>
          </div>
        </div>
      </div>
    </template>

    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeModal">
      <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold text-gray-800">{{ editingLivre ? 'Modifier' : 'Ajouter' }} un livre</h2>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <form @submit.prevent="saveLivre" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Titre</label>
              <input v-model="form.titre" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Quantité</label>
              <input v-model.number="form.qte" type="number" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Priorité</label>
              <input v-model="form.priorite" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">ISBN</label>
              <input v-model="form.isbn"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Date de publication</label>
              <input v-model="form.datepub" type="date" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Auteur</label>
              <select v-model="form.auteur" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                <option value="">Sélectionner un auteur</option>
                <option v-for="auteur in auteurs" :key="auteur.id" :value="`/api/auteurs/${auteur.id}`">
                  {{ auteur.nom }} {{ auteur.prenom }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Catégorie</label>
              <select v-model="form.categorie" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                <option value="">Sélectionner une catégorie</option>
                <option v-for="categorie in categories" :key="categorie.id" :value="`/api/categories/${categorie.id}`">
                  {{ categorie.designation }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Éditeur</label>
              <select v-model="form.editeur" required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent">
                <option value="">Sélectionner un éditeur</option>
                <option v-for="editeur in editeurs" :key="editeur.id" :value="`/api/editeurs/${editeur.id}`">
                  {{ editeur.nom }}
                </option>
              </select>
            </div>
          </div>
          <div class="flex space-x-3 mt-6 pt-6 border-t border-gray-200">
            <button type="submit"
              class="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 shadow-lg transform transition-all hover:scale-105">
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
import { livreService } from '../services/livreService'
import { auteurService } from '../services/auteurService'
import { categorieService } from '../services/categorieService'
import { editeurService } from '../services/editeurService'
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Livres',
  setup() {
    const authStore = useAuthStore()
    const livres = ref([])
    const auteurs = ref([])
    const categories = ref([])
    const editeurs = ref([])
    const loading = ref(false)
    const error = ref('')
    const successMessage = ref('')
    const showModal = ref(false)
    const editingLivre = ref(null)
    const form = ref({
      titre: '',
      qte: 0,
      priorite: '',
      isbn: '',
      datepub: '',
      auteur: '',
      categorie: '',
      editeur: '',
    })

    const loadData = async () => {
      loading.value = true
      error.value = ''
      try {
        const [livresData, auteursData, categoriesData, editeursData] = await Promise.all([
          livreService.getAll(),
          auteurService.getAll(),
          categorieService.getAll(),
          editeurService.getAll(),
        ])
        livres.value = livresData['hydra:member'] || livresData
        auteurs.value = auteursData['hydra:member'] || auteursData
        categories.value = categoriesData['hydra:member'] || categoriesData
        editeurs.value = editeursData['hydra:member'] || editeursData
      } catch (err) {
        console.error('Erreur lors du chargement:', err)
        error.value = err.response?.data?.message || err.message || 'Erreur lors du chargement des données'
      } finally {
        loading.value = false
      }
    }

    const editLivre = (livre) => {
      editingLivre.value = livre
      form.value = {
        titre: livre.titre,
        qte: livre.qte,
        priorite: livre.priorite,
        isbn: livre.isbn || '',
        datepub: livre.datepub?.split('T')[0] || '',
        auteur: livre.auteur ? `/api/auteurs/${livre.auteur.id}` : '',
        categorie: livre.categorie ? `/api/categories/${livre.categorie.id}` : '',
        editeur: livre.editeur ? `/api/editeurs/${livre.editeur.id}` : '',
      }
      showModal.value = true
    }

    const saveLivre = async () => {
      try {
        error.value = ''
        successMessage.value = ''
        const livreData = {
          titre: form.value.titre,
          qte: parseInt(form.value.qte),
          priorite: form.value.priorite,
          isbn: form.value.isbn || null,
          datepub: form.value.datepub,
          auteur: form.value.auteur,
          categorie: form.value.categorie,
          editeur: form.value.editeur,
        }

        if (editingLivre.value) {
          await livreService.update(editingLivre.value.id, livreData)
          successMessage.value = 'Livre modifié avec succès'
        } else {
          await livreService.create(livreData)
          successMessage.value = 'Livre ajouté avec succès'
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
        } else if (errorData?.['hydra:title']) {
          error.value = errorData['hydra:title']
        } else if (errorData?.violations) {
          error.value = errorData.violations.map(v => v.message).join(', ')
        } else {
          error.value = err.message || 'Erreur lors de l\'enregistrement'
        }
      }
    }

    const deleteLivre = async (id) => {
      if (confirm('Êtes-vous sûr de vouloir supprimer ce livre ?')) {
        try {
          await livreService.delete(id)
          loadData()
        } catch (err) {
          error.value = 'Erreur lors de la suppression'
        }
      }
    }

    const closeModal = () => {
      showModal.value = false
      editingLivre.value = null
      form.value = {
        titre: '',
        qte: 0,
        priorite: '',
        isbn: '',
        datepub: '',
        auteur: '',
        categorie: '',
        editeur: '',
      }
    }

    onMounted(loadData)

    return {
      authStore,
      livres,
      auteurs,
      categories,
      editeurs,
      loading,
      error,
      successMessage,
      showModal,
      editingLivre,
      form,
      editLivre,
      saveLivre,
      deleteLivre,
      closeModal,
    }
  },
}
</script>
