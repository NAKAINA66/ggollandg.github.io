# ZENJOB - Plateforme d'emplois flexibles

## 🎯 Présentation du projet

ZENJOB est une plateforme numérique innovante qui facilite la mise en relation entre étudiants, jeunes professionnels et employeurs pour des emplois flexibles. Notre solution digitalise entièrement le processus de recherche d'emploi temporaire, de la candidature au paiement.

### Objectifs
- ✅ Solution simple, rapide et sécurisée pour les emplois temporaires
- 🔄 Digitalisation complète des processus RH
- 📱 Expérience utilisateur optimisée sur web et mobile
- 🔒 Sécurité et conformité RGPD

### Cibles
- **Candidats** : Étudiants, jeunes diplômés, jeunes professionnels
- **Employeurs** : Entreprises de tous secteurs (commerce, logistique, services, IT)

## 🏗️ Architecture technique

```
ZENJOB/
├── backend/              # API REST Node.js + Express
│   ├── src/
│   │   ├── controllers/  # Contrôleurs API
│   │   ├── models/       # Modèles de données
│   │   ├── routes/       # Routes API
│   │   ├── middleware/   # Middleware (auth, validation)
│   │   ├── services/     # Services métier
│   │   └── utils/        # Utilitaires
│   ├── config/          # Configuration
│   └── tests/           # Tests unitaires et d'intégration
├── frontend/            # Application web React
│   ├── src/
│   │   ├── components/  # Composants réutilisables
│   │   ├── pages/       # Pages de l'application
│   │   ├── hooks/       # Hooks personnalisés
│   │   ├── services/    # Services API
│   │   ├── utils/       # Utilitaires
│   │   └── styles/      # Styles et thèmes
│   └── public/          # Assets statiques
├── mobile/              # Application mobile React Native
│   ├── src/
│   │   ├── components/  # Composants mobiles
│   │   ├── screens/     # Écrans de navigation
│   │   ├── navigation/  # Configuration navigation
│   │   └── services/    # Services API mobiles
│   ├── android/         # Configuration Android
│   └── ios/             # Configuration iOS
├── shared/              # Code partagé
│   ├── types/           # Types TypeScript
│   ├── constants/       # Constantes
│   └── utils/           # Utilitaires partagés
└── docs/                # Documentation
    ├── api/             # Documentation API
    ├── user/            # Guide utilisateur
    └── technical/       # Documentation technique
```

## 🚀 Fonctionnalités principales

### Pour les candidats
- 📝 Inscription et profil complet avec vérifications
- 🔍 Recherche avancée d'emplois avec filtres
- 📅 Gestion du planning personnel
- ⏰ Saisie et validation des heures travaillées
- 💳 Suivi des paiements et documents administratifs

### Pour les employeurs
- 📢 Publication et gestion d'offres d'emploi
- 👥 Visualisation et tri des candidatures
- ✅ Validation des heures travaillées
- 💬 Messagerie interne avec candidats

### Fonctionnalités avancées
- ⭐ Système d'évaluations
- 📱 Notifications en temps réel
- 🔗 Intégration calendriers externes
- 🌍 Support multi-langues (FR, DE, EN)

## 🛠️ Technologies utilisées

### Backend
- **Node.js** + **Express.js** - API REST
- **PostgreSQL** - Base de données principale
- **Redis** - Cache et sessions
- **JWT** - Authentification
- **Stripe** - Gestion des paiements
- **Nodemailer** - Envoi d'emails

### Frontend
- **React 18** + **TypeScript**
- **Tailwind CSS** - Styling moderne
- **React Query** - Gestion d'état et cache
- **React Hook Form** - Gestion des formulaires
- **React Router** - Navigation

### Mobile
- **React Native** - Applications natives
- **React Navigation** - Navigation mobile
- **Async Storage** - Stockage local

### DevOps & Sécurité
- **Docker** - Containerisation
- **GitHub Actions** - CI/CD
- **ESLint + Prettier** - Qualité du code
- **JWT + OAuth 2.0** - Authentification sécurisée
- **Conformité RGPD**

## 📦 Installation et démarrage

### Prérequis
- Node.js 18+
- PostgreSQL 14+
- Redis 6+
- React Native CLI (pour mobile)

### Installation rapide

```bash
# Cloner le projet
git clone https://github.com/votre-org/zenjob.git
cd zenjob

# Installer les dépendances
npm run install:all

# Configuration environnement
cp .env.example .env
# Éditer .env avec vos configurations

# Démarrer tous les services
npm run dev
```

### Services disponibles
- **Backend API** : http://localhost:3001
- **Frontend Web** : http://localhost:3000
- **Documentation API** : http://localhost:3001/api-docs

## 📋 Roadmap de développement

### Phase 1 : MVP (Mois 1-2)
- [x] Structure de projet et configuration
- [ ] API authentification et gestion utilisateurs
- [ ] Interface web de base (inscription, connexion)
- [ ] Gestion des profils candidats/employeurs

### Phase 2 : Fonctionnalités core (Mois 2-3)
- [ ] Système de recherche et candidatures
- [ ] Gestion des missions et plannings
- [ ] Interface employeur complète
- [ ] Application mobile de base

### Phase 3 : Avancé (Mois 3-4)
- [ ] Système de paiements et documents
- [ ] Notifications et messagerie
- [ ] Évaluations et ratings
- [ ] Optimisations et tests

### Phase 4 : Production (Mois 4-5)
- [ ] Sécurisation et conformité RGPD
- [ ] Tests utilisateurs et corrections
- [ ] Déploiement et monitoring
- [ ] Documentation et formation

## 🔒 Sécurité et conformité

- **RGPD** : Gestion complète des données personnelles
- **Chiffrement** : Données sensibles chiffrées
- **Authentification** : JWT + 2FA optionnel
- **Audit** : Logs complets des actions utilisateurs
- **Transactions** : Sécurisation via Stripe

## 📞 Support et contribution

- **Documentation** : [docs/](./docs/)
- **Issues** : GitHub Issues
- **Contact** : support@zenjob.com

## 📄 Licence

Copyright © 2024 ZENJOB. Tous droits réservés.