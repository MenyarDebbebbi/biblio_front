<template>
  <div class="container mx-auto p-6 max-w-4xl">
    <div class="bg-white rounded-xl shadow-lg p-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-6">Mon Profil</h1>
      <div class="space-y-6">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
          <div class="px-4 py-3 bg-gray-50 rounded-lg border border-gray-200">
            {{ authStore.user?.email }}
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">Rôles</label>
          <div class="flex flex-wrap gap-2">
            <span
              v-for="role in authStore.user?.roles"
              :key="role"
              class="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-sm font-medium"
            >
              {{ role }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { useAuthStore } from '../stores/auth'

export default {
  name: 'Profile',
  setup() {
    const authStore = useAuthStore()
    return { authStore }
  },
}
</script>

