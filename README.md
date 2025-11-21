# Vue.js Frontend

Frontend Vue.js pour consommer l'API Symfony.

## Installation

```bash
yarn install
```

## Configuration

Modifier l'URL de l'API dans `src/services/api.js` si nécessaire (par défaut : `http://localhost:8000/api`)

## Démarrage

```bash
yarn dev
```

L'application sera accessible sur `http://localhost:5173`

## Fonctionnalités

- Authentification avec JWT
- Gestion des rôles (SUPER_ADMIN, ADMIN, USER)
- CRUD complet pour :
  - Livres
  - Auteurs
  - Editeurs
  - Categories
  - Users (SUPER_ADMIN uniquement)

## Structure

- `src/services/` : Services pour appeler l'API
- `src/stores/` : Stores Pinia pour la gestion d'état
- `src/views/` : Composants de pages
- `src/router/` : Configuration des routes avec protection par rôle
