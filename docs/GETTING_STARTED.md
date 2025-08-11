# Guide de démarrage rapide - ZENJOB

## 🚀 Introduction

ZENJOB est une plateforme numérique complète qui facilite la mise en relation entre étudiants, jeunes professionnels et employeurs pour des emplois flexibles. Ce guide vous permettra de configurer et démarrer l'application en local.

## 📋 Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** 18+ ([télécharger](https://nodejs.org/))
- **npm** 8+ (inclus avec Node.js)
- **PostgreSQL** 14+ ([télécharger](https://www.postgresql.org/download/))
- **Redis** 6+ ([télécharger](https://redis.io/download))
- **Git** ([télécharger](https://git-scm.com/))

### Optionnel (mais recommandé)
- **Docker** & **Docker Compose** ([télécharger](https://www.docker.com/))

## 🛠️ Installation

### Option 1: Installation avec Docker (Recommandé)

1. **Cloner le projet**
   ```bash
   git clone https://github.com/votre-org/zenjob.git
   cd zenjob
   ```

2. **Démarrer avec Docker Compose**
   ```bash
   # Démarrer tous les services
   docker-compose up -d
   
   # Voir les logs
   docker-compose logs -f
   ```

3. **Accéder aux services**
   - **Frontend** : http://localhost:3000
   - **Backend API** : http://localhost:3001
   - **Base de données** : http://localhost:8080 (Adminer)
   - **Emails de test** : http://localhost:8025 (MailHog)

### Option 2: Installation manuelle

1. **Cloner et installer**
   ```bash
   git clone https://github.com/votre-org/zenjob.git
   cd zenjob
   npm run install:all
   ```

2. **Configurer les variables d'environnement**
   ```bash
   # Backend
   cp backend/.env.example backend/.env
   # Éditer backend/.env avec vos paramètres
   
   # Frontend
   cp frontend/.env.example frontend/.env
   # Éditer frontend/.env si nécessaire
   ```

3. **Démarrer PostgreSQL et Redis**
   ```bash
   # Sur macOS avec Homebrew
   brew services start postgresql
   brew services start redis
   
   # Sur Ubuntu/Debian
   sudo systemctl start postgresql
   sudo systemctl start redis
   ```

4. **Initialiser la base de données**
   ```bash
   cd backend
   npm run db:migrate
   npm run db:seed
   ```

5. **Démarrer les services**
   ```bash
   # Terminal 1 - Backend
   cd backend && npm run dev
   
   # Terminal 2 - Frontend
   cd frontend && npm run dev
   ```

## 🌟 Fonctionnalités principales

### Pour les candidats
- ✅ Inscription et création de profil complet
- 🔍 Recherche avancée d'emplois avec filtres géographiques
- 📱 Interface mobile-first responsive
- 📅 Gestion du planning personnel
- ⏰ Saisie et validation des heures travaillées
- 💳 Suivi des paiements et téléchargement des documents

### Pour les employeurs
- 📢 Publication et gestion d'offres d'emploi
- 👥 Visualisation et tri des candidatures
- ✅ Validation des heures travaillées
- 💬 Messagerie interne avec les candidats
- 📊 Tableau de bord avec statistiques

### Fonctionnalités avancées
- 🔔 Notifications temps réel
- ⭐ Système d'évaluations bidirectionnelles
- 🗺️ Géolocalisation et calcul de distances
- 🌍 Support multi-langues (FR, DE, EN)
- 🔒 Conformité RGPD complète

## 📱 Architecture technique

```
ZENJOB/
├── backend/          # API REST Node.js + Express + PostgreSQL
├── frontend/         # Application React + TypeScript + Tailwind
├── mobile/           # Application React Native (iOS/Android)
├── shared/           # Types et utilitaires partagés
└── docs/             # Documentation
```

### Stack technologique

**Backend**
- Node.js + Express.js + TypeScript
- PostgreSQL + Prisma ORM
- Redis pour le cache
- JWT pour l'authentification
- Stripe pour les paiements

**Frontend**
- React 18 + TypeScript
- Tailwind CSS + Headless UI
- React Query pour l'état serveur
- React Hook Form pour les formulaires
- Framer Motion pour les animations

**Mobile**
- React Native + TypeScript
- Navigation native
- Stockage local sécurisé

## 🧪 Tests et développement

### Commandes utiles

```bash
# Tests
npm run test                    # Tous les tests
npm run test:backend           # Tests backend uniquement
npm run test:frontend          # Tests frontend uniquement

# Linting et formatage
npm run lint                   # Vérifier le code
npm run lint:fix               # Corriger automatiquement
npm run format                 # Formater avec Prettier

# Base de données
npm run db:migrate             # Appliquer les migrations
npm run db:seed                # Données de test
npm run db:reset               # Réinitialiser complètement
npm run db:studio              # Interface Prisma Studio

# Build de production
npm run build                  # Build tous les modules
npm run build:backend          # Build backend uniquement
npm run build:frontend         # Build frontend uniquement
```

### Variables d'environnement importantes

**Backend (.env)**
```env
# Base de données
DATABASE_URL="postgresql://user:password@localhost:5432/zenjob_db"

# JWT
JWT_SECRET="votre-clé-secrète-très-longue"

# Email
SMTP_HOST=smtp.gmail.com
SMTP_USER=votre-email@gmail.com
SMTP_PASS=votre-mot-de-passe-app

# Stripe
STRIPE_SECRET_KEY=sk_test_votre_clé_stripe
```

## 📦 Déploiement

### Production avec Docker

```bash
# Build des images de production
docker-compose -f docker-compose.prod.yml build

# Démarrer en production
docker-compose -f docker-compose.prod.yml up -d
```

### Déploiement manuel

```bash
# Build de production
npm run build

# Variables d'environnement de production
export NODE_ENV=production
export DATABASE_URL="votre-url-db-production"

# Démarrer
npm start
```

## 🔧 Configuration avancée

### SSL/HTTPS
En production, configurez un reverse proxy (nginx) avec SSL :

```nginx
server {
    listen 443 ssl;
    server_name zenjob.com;
    
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    location /api {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Monitoring et logs

```bash
# Logs en temps réel
docker-compose logs -f backend
docker-compose logs -f frontend

# Métriques (optionnel)
docker-compose --profile monitoring up -d
```

## 🆘 Dépannage

### Problèmes courants

**Port déjà utilisé**
```bash
# Vérifier les ports utilisés
lsof -i :3000
lsof -i :3001

# Arrêter les processus
kill -9 PID
```

**Erreur de base de données**
```bash
# Vérifier la connexion
psql -h localhost -p 5432 -U zenjob_user -d zenjob_db

# Recréer la base si nécessaire
npm run db:reset
```

**Erreur de permissions**
```bash
# Corriger les permissions
sudo chown -R $USER:$USER .
chmod -R 755 .
```

## 📞 Support

- **Documentation** : [docs/](../docs/)
- **Issues** : [GitHub Issues](https://github.com/votre-org/zenjob/issues)
- **Email** : support@zenjob.com

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/amelioration`)
3. Commit les changements (`git commit -m 'Ajout fonctionnalité'`)
4. Push la branche (`git push origin feature/amelioration`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence propriétaire ZENJOB. Tous droits réservés.