
# ItGen - Plateforme de Gestion Communautaire

![ItGen Logo](public/placeholder.svg)

## 📝 Présentation du Projet

ItGen est une plateforme web de gestion communautaire développée pour faciliter l'administration des membres, des cotisations et des allocations au sein d'une communauté. Elle permet également la communication entre les membres à travers un système d'actualités et de commentaires.

## ✨ Fonctionnalités Principales

- **Tableau de bord** - Vue d'ensemble des activités récentes et des statistiques
- **Gestion des utilisateurs** - Administration des membres avec différents rôles
- **Cotisations** - Suivi et gestion des contributions financières des membres
- **Allocations** - Attribution et suivi des allocations maison
- **Actualités** - Publication et consultation des informations communautaires
- **Commentaires** - Système de discussion sur les actualités
- **Documentation** - Documentation complète du système

## 👥 Rôles et Permissions

### PDG
- Accès complet à toutes les fonctionnalités
- Gestion des utilisateurs
- Publication d'actualités
- Approbation des allocations

### Gestionnaire
- Gestion des cotisations
- Gestion des allocations
- Modération des commentaires

### Membre
- Consultation des actualités
- Ajout de commentaires
- Consultation de l'historique personnel
- Demande d'allocations

## 🚀 Technologies Utilisées

- **Frontend**
  - React 18
  - TypeScript
  - Tailwind CSS
  - Shadcn UI (bibliothèque de composants)
  - React Router v6 (navigation)
  - React Query (gestion d'état et requêtes)
  - Recharts (visualisations de données)
  - React PDF (génération de documents)

- **Design et UI**
  - Interface responsive
  - Thèmes personnalisés
  - Animations fluides
  - Mode clair/sombre

## 📊 Structure du Projet

```
src/
├── components/              # Composants réutilisables
│   ├── layout/              # Composants de mise en page (Header, Sidebar)
│   └── ui/                  # Composants d'interface utilisateur
├── contexts/                # Contextes React (Auth, etc.)
├── hooks/                   # Hooks personnalisés 
├── lib/                     # Utilitaires et fonctions d'aide
├── pages/                   # Pages de l'application
├── services/                # Services pour les appels API
└── types/                   # Définitions de types TypeScript
```

## 💰 Devise

Tous les montants dans l'application sont affichés en Ariary, la devise officielle de Madagascar.

## 🔒 Authentification

Le système d'authentification comprend:
- Connexion avec email et mot de passe
- Gestion des sessions
- Protection des routes en fonction des rôles

## 🛠️ Installation et Configuration

### Prérequis
- Node.js v18 ou supérieur
- NPM v9 ou supérieur

### Installation

1. Cloner le dépôt
```bash
git clone https://github.com/votre-organisation/itgen.git
cd itgen
```

2. Installer les dépendances
```bash
npm install
```

3. Démarrer le serveur de développement
```bash
npm run dev
```

4. Accéder à l'application
```
http://localhost:5173
```

## 📱 Fonctionnalités Responsive

L'application est entièrement responsive et s'adapte à tous les appareils:
- Ordinateurs de bureau
- Tablettes
- Smartphones

## 🌐 Navigation

La navigation est organisée de manière intuitive:
- Barre latérale pour la navigation principale
- Fil d'Ariane pour le suivi de la navigation
- Navigation fluide entre les pages

## 📄 Documentation Intégrée

L'application inclut une documentation complète accessible depuis l'interface. Elle peut être:
- Consultée en ligne
- Téléchargée au format PDF

## 👁️ Aperçu des Interfaces

### Tableau de Bord
- Résumé des activités récentes
- Statistiques des cotisations et allocations
- Graphiques d'évolution

### Page des Utilisateurs
- Liste des membres
- Filtrage par rôle
- Actions rapides (édition, suppression)

### Cotisations
- Historique des cotisations
- Ajout de nouvelles cotisations
- Visualisation par période

### Allocations
- Demandes d'allocation
- Historique des allocations
- Statut des demandes

## 🔐 Comptes de Démonstration

### PDG
- Email: pdg@itgen.com
- Mot de passe: pdg123

### Gestionnaire
- Email: gestionnaire@itgen.com
- Mot de passe: gestion123

### Membre
- Email: membre@itgen.com
- Mot de passe: membre123

## 🤝 Contribution

Les contributions sont les bienvenues! N'hésitez pas à:
1. Fork le projet
2. Créer une branche pour votre fonctionnalité
3. Soumettre une Pull Request

## 📜 Licence

Ce projet est sous licence [MIT](LICENSE).

## 📞 Contact

Pour toute question concernant ce projet, veuillez contacter l'équipe ItGen.

---

© 2024 ItGen - Tous droits réservés
