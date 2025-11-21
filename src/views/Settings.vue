<template>
    <div class="container mx-auto p-6 max-w-4xl">
        <div class="bg-white rounded-xl shadow-lg p-8">
            <h1 class="text-3xl font-bold text-gray-800 mb-6">Paramètres</h1>
            <div class="space-y-6">
                <div class="border-b border-gray-200 pb-6">
                    <h2 class="text-xl font-semibold text-gray-700 mb-4">Préférences</h2>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <label class="text-sm font-medium text-gray-700">Mode sombre</label>
                                <p class="text-sm text-gray-500">Activer le mode sombre</p>
                            </div>
                            <button
                                class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200 transition-colors">
                                <span
                                    class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-1"></span>
                            </button>
                        </div>
                    </div>
                </div>
                <div>
                    <h2 class="text-xl font-semibold text-gray-700 mb-4">Notifications</h2>
                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <label class="text-sm font-medium text-gray-700">Notifications par email</label>
                                <p class="text-sm text-gray-500">Recevoir des notifications par email</p>
                            </div>
                            <button
                                class="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600 transition-colors">
                                <span
                                    class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform translate-x-6"></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Settings',
}
</script>
