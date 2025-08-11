// Configuration de l'application
export const APP_CONFIG = {
  NAME: 'ZENJOB',
  VERSION: '1.0.0',
  DESCRIPTION: 'Plateforme d\'emplois flexibles',
  CONTACT_EMAIL: 'support@zenjob.com',
  WEBSITE: 'https://zenjob.com'
} as const;

// URLs de l'API
export const API_ENDPOINTS = {
  BASE_URL: process.env.NODE_ENV === 'production' 
    ? 'https://api.zenjob.com' 
    : 'http://localhost:3001',
  
  // Authentification
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    FORGOT_PASSWORD: '/auth/forgot-password',
    RESET_PASSWORD: '/auth/reset-password',
    VERIFY_EMAIL: '/auth/verify-email'
  },

  // Utilisateurs
  USERS: {
    PROFILE: '/users/profile',
    UPDATE_PROFILE: '/users/profile',
    UPLOAD_DOCUMENT: '/users/documents',
    DOCUMENTS: '/users/documents'
  },

  // Emplois
  JOBS: {
    BASE: '/jobs',
    SEARCH: '/jobs/search',
    BY_ID: (id: string) => `/jobs/${id}`,
    APPLICATIONS: (id: string) => `/jobs/${id}/applications`,
    PUBLISH: (id: string) => `/jobs/${id}/publish`
  },

  // Candidatures
  APPLICATIONS: {
    BASE: '/applications',
    BY_ID: (id: string) => `/applications/${id}`,
    STATUS: (id: string) => `/applications/${id}/status`
  },

  // Missions
  MISSIONS: {
    BASE: '/missions',
    BY_ID: (id: string) => `/missions/${id}`,
    TIME_TRACKING: (id: string) => `/missions/${id}/time-tracking`,
    CHECK_IN: (id: string) => `/missions/${id}/check-in`,
    CHECK_OUT: (id: string) => `/missions/${id}/check-out`
  },

  // Paiements
  PAYMENTS: {
    BASE: '/payments',
    HISTORY: '/payments/history',
    DOCUMENTS: '/payments/documents'
  }
} as const;

// Secteurs d'activité
export const SECTORS = [
  'Commerce et vente',
  'Restauration et hôtellerie', 
  'Logistique et transport',
  'Services à la personne',
  'Événementiel',
  'Informatique et digital',
  'Éducation et formation',
  'Santé et social',
  'Construction et BTP',
  'Administration et bureautique',
  'Marketing et communication',
  'Industrie et production',
  'Agriculture et environnement',
  'Art et culture',
  'Sport et loisirs'
] as const;

// Catégories d'emplois
export const JOB_CATEGORIES = {
  'Commerce et vente': [
    'Vendeur/Vendeuse',
    'Caissier/Caissière', 
    'Conseiller clientèle',
    'Inventaire',
    'Mise en rayon',
    'Démonstration produit'
  ],
  'Restauration et hôtellerie': [
    'Serveur/Serveuse',
    'Cuisinier/Cuisinière',
    'Aide de cuisine',
    'Barman/Barmaid',
    'Réceptionniste',
    'Femme/Homme de chambre'
  ],
  'Logistique et transport': [
    'Préparateur de commande',
    'Livreur/Livreuse',
    'Manutentionnaire',
    'Chauffeur',
    'Agent de tri',
    'Inventaire'
  ],
  'Événementiel': [
    'Hôte/Hôtesse d\'accueil',
    'Agent de sécurité',
    'Technicien son/lumière',
    'Assistant événementiel',
    'Animateur',
    'Photographe'
  ]
} as const;

// Compétences disponibles
export const SKILLS = [
  // Compétences générales
  'Communication',
  'Travail en équipe',
  'Autonomie',
  'Rigueur',
  'Ponctualité',
  'Adaptabilité',
  'Résistance au stress',
  'Sens du service',
  
  // Compétences techniques
  'Informatique (Pack Office)',
  'Caisse enregistreuse',
  'Conduite (Permis B)',
  'Conduite poids lourd',
  'Manutention',
  'Hygiène alimentaire',
  'Premiers secours',
  'Comptabilité',
  
  // Compétences spécialisées
  'Photographie',
  'Montage vidéo',
  'Réseaux sociaux',
  'Vente',
  'Animation',
  'Cuisine',
  'Service en salle'
] as const;

// Langues supportées
export const LANGUAGES = {
  fr: { name: 'Français', flag: '🇫🇷' },
  en: { name: 'English', flag: '🇬🇧' },
  de: { name: 'Deutsch', flag: '🇩🇪' },
  es: { name: 'Español', flag: '🇪🇸' },
  it: { name: 'Italiano', flag: '🇮🇹' },
  pt: { name: 'Português', flag: '🇵🇹' },
  ar: { name: 'العربية', flag: '🇸🇦' },
  zh: { name: '中文', flag: '🇨🇳' }
} as const;

// Niveaux de langue
export const LANGUAGE_LEVELS = {
  basic: 'Débutant',
  intermediate: 'Intermédiaire', 
  advanced: 'Avancé',
  native: 'Langue maternelle'
} as const;

// Modes de transport
export const TRANSPORT_MODES = {
  car: { name: 'Voiture', icon: '🚗' },
  public_transport: { name: 'Transport en commun', icon: '🚌' },
  bike: { name: 'Vélo', icon: '🚲' },
  walking: { name: 'À pied', icon: '🚶' }
} as const;

// Niveaux d'éducation
export const EDUCATION_LEVELS = {
  none: 'Aucun diplôme',
  highschool: 'Baccalauréat',
  bachelor: 'Licence/Bachelor',
  master: 'Master',
  phd: 'Doctorat',
  other: 'Autre'
} as const;

// Formats de date et heure
export const DATE_FORMATS = {
  SHORT: 'DD/MM/YYYY',
  LONG: 'DD MMMM YYYY',
  WITH_TIME: 'DD/MM/YYYY HH:mm',
  TIME_ONLY: 'HH:mm'
} as const;

// Limites de l'application
export const LIMITS = {
  MAX_FILE_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_PROFILE_PICTURE_SIZE: 5 * 1024 * 1024, // 5MB
  MAX_DOCUMENT_SIZE: 10 * 1024 * 1024, // 10MB
  MAX_SEARCH_RADIUS: 100, // km
  DEFAULT_SEARCH_RADIUS: 25, // km
  MAX_JOB_TITLE_LENGTH: 100,
  MAX_JOB_DESCRIPTION_LENGTH: 5000,
  MAX_COVER_LETTER_LENGTH: 1000,
  PAGINATION_DEFAULT_LIMIT: 20,
  PAGINATION_MAX_LIMIT: 100
} as const;

// Paramètres de validation
export const VALIDATION = {
  PASSWORD_MIN_LENGTH: 8,
  PASSWORD_REQUIRE_SPECIAL: true,
  PASSWORD_REQUIRE_NUMBER: true,
  PASSWORD_REQUIRE_UPPERCASE: true,
  PHONE_REGEX: /^\+?[1-9]\d{8,14}$/,
  POSTAL_CODE_REGEX: /^\d{5}$/,
  SIRET_REGEX: /^\d{14}$/
} as const;

// Types de fichiers acceptés
export const ACCEPTED_FILE_TYPES = {
  IMAGES: ['image/jpeg', 'image/png', 'image/webp'],
  DOCUMENTS: ['application/pdf', 'image/jpeg', 'image/png'],
  PROFILE_PICTURE: ['image/jpeg', 'image/png', 'image/webp']
} as const;

// Messages d'erreur
export const ERROR_MESSAGES = {
  VALIDATION: {
    REQUIRED: 'Ce champ est obligatoire',
    EMAIL_INVALID: 'Adresse email invalide',
    PASSWORD_TOO_SHORT: `Le mot de passe doit contenir au moins ${VALIDATION.PASSWORD_MIN_LENGTH} caractères`,
    PASSWORD_WEAK: 'Le mot de passe doit contenir au moins une majuscule, un chiffre et un caractère spécial',
    PHONE_INVALID: 'Numéro de téléphone invalide',
    FILE_TOO_LARGE: 'Le fichier est trop volumineux',
    FILE_TYPE_INVALID: 'Type de fichier non autorisé'
  },
  AUTH: {
    INVALID_CREDENTIALS: 'Email ou mot de passe incorrect',
    ACCOUNT_NOT_VERIFIED: 'Veuillez vérifier votre email',
    ACCOUNT_SUSPENDED: 'Votre compte a été suspendu',
    TOKEN_EXPIRED: 'Session expirée, veuillez vous reconnecter'
  },
  GENERIC: {
    NETWORK_ERROR: 'Erreur de connexion, veuillez réessayer',
    SERVER_ERROR: 'Erreur serveur, veuillez réessayer plus tard',
    NOT_FOUND: 'Ressource non trouvée',
    UNAUTHORIZED: 'Accès non autorisé',
    FORBIDDEN: 'Action non autorisée'
  }
} as const;

// Messages de succès
export const SUCCESS_MESSAGES = {
  PROFILE_UPDATED: 'Profil mis à jour avec succès',
  APPLICATION_SUBMITTED: 'Candidature envoyée avec succès',
  DOCUMENT_UPLOADED: 'Document téléchargé avec succès',
  PASSWORD_RESET_SENT: 'Email de réinitialisation envoyé',
  EMAIL_VERIFIED: 'Email vérifié avec succès',
  JOB_PUBLISHED: 'Offre d\'emploi publiée avec succès',
  TIME_TRACKING_SUBMITTED: 'Heures soumises avec succès'
} as const;