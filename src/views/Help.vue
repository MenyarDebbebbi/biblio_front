<template>
  <div class="container mx-auto p-6 max-w-4xl">
    <div class="bg-white rounded-xl shadow-lg p-8">
      <h1 class="text-3xl font-bold text-gray-800 mb-6">Aide</h1>
      <div class="space-y-6">
        <div>
          <h2 class="text-xl font-semibold text-gray-700 mb-3">Comment utiliser l'application ?</h2>
          <p class="text-gray-600 mb-4">
            Cette application vous permet de gérer votre bibliothèque de livres. Vous pouvez consulter, ajouter, modifier et supprimer des livres selon vos permissions.
          </p>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-gray-700 mb-3">Rôles et permissions</h2>
          <ul class="list-disc list-inside space-y-2 text-gray-600">
            <li><strong>ROLE_USER:</strong> Accès en lecture seule aux livres</li>
            <li><strong>ROLE_ADMIN:</strong> Peut gérer les livres, auteurs, éditeurs et catégories</li>
            <li><strong>ROLE_SUPER_ADMIN:</strong> Accès complet, peut gérer les utilisateurs</li>
          </ul>
        </div>
        <div>
          <h2 class="text-xl font-semibold text-gray-700 mb-3">Contact</h2>
          <p class="text-gray-600">
            Pour toute question ou assistance, veuillez contacter l'administrateur système.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Help',
}
</script>

