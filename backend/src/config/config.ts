import dotenv from 'dotenv';
import { z } from 'zod';

// Charger les variables d'environnement
dotenv.config();

// Schéma de validation de la configuration
const configSchema = z.object({
  // Application
  nodeEnv: z.enum(['development', 'production', 'test']).default('development'),
  port: z.number().int().positive().default(3001),
  apiVersion: z.string().default('v1'),

  // Base de données
  databaseUrl: z.string().url(),

  // Redis
  redisUrl: z.string().url(),

  // JWT
  jwtSecret: z.string().min(32),
  jwtRefreshSecret: z.string().min(32),
  jwtExpiresIn: z.string().default('15m'),
  jwtRefreshExpiresIn: z.string().default('7d'),

  // Chiffrement
  encryptionKey: z.string().length(32),

  // Email
  smtpHost: z.string(),
  smtpPort: z.number().int().positive().default(587),
  smtpUser: z.string().email(),
  smtpPass: z.string(),
  smtpFrom: z.string().email(),

  // Upload
  uploadDir: z.string().default('uploads'),
  maxFileSize: z.number().int().positive().default(10485760), // 10MB
  allowedFileTypes: z.string().default('image/jpeg,image/png,image/webp,application/pdf'),

  // APIs externes
  googleMapsApiKey: z.string().optional(),

  // Stripe
  stripeSecretKey: z.string(),
  stripeWebhookSecret: z.string(),

  // URLs
  frontendUrl: z.string().url(),
  mobileDeepLinkUrl: z.string(),

  // Sécurité
  corsOrigin: z.string(),
  rateLimitWindowMs: z.number().int().positive().default(900000), // 15 minutes
  rateLimitMaxRequests: z.number().int().positive().default(100),

  // Logs
  logLevel: z.enum(['error', 'warn', 'info', 'debug']).default('info'),
  logFile: z.string().default('logs/app.log'),

  // RGPD
  dataRetentionDays: z.number().int().positive().default(2555), // 7 ans
  anonymizationDelayDays: z.number().int().positive().default(30),

  // Développement
  enableSwagger: z.boolean().default(false),
  enablePrismaStudio: z.boolean().default(false)
});

// Fonction pour parser et valider la configuration
const parseConfig = () => {
  const rawConfig = {
    // Application
    nodeEnv: process.env.NODE_ENV,
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : undefined,
    apiVersion: process.env.API_VERSION,

    // Base de données
    databaseUrl: process.env.DATABASE_URL,

    // Redis
    redisUrl: process.env.REDIS_URL,

    // JWT
    jwtSecret: process.env.JWT_SECRET,
    jwtRefreshSecret: process.env.JWT_REFRESH_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN,
    jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN,

    // Chiffrement
    encryptionKey: process.env.ENCRYPTION_KEY,

    // Email
    smtpHost: process.env.SMTP_HOST,
    smtpPort: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : undefined,
    smtpUser: process.env.SMTP_USER,
    smtpPass: process.env.SMTP_PASS,
    smtpFrom: process.env.SMTP_FROM,

    // Upload
    uploadDir: process.env.UPLOAD_DIR,
    maxFileSize: process.env.MAX_FILE_SIZE ? parseInt(process.env.MAX_FILE_SIZE, 10) : undefined,
    allowedFileTypes: process.env.ALLOWED_FILE_TYPES,

    // APIs externes
    googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY,

    // Stripe
    stripeSecretKey: process.env.STRIPE_SECRET_KEY,
    stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,

    // URLs
    frontendUrl: process.env.FRONTEND_URL,
    mobileDeepLinkUrl: process.env.MOBILE_DEEP_LINK_URL,

    // Sécurité
    corsOrigin: process.env.CORS_ORIGIN,
    rateLimitWindowMs: process.env.RATE_LIMIT_WINDOW_MS ? parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) : undefined,
    rateLimitMaxRequests: process.env.RATE_LIMIT_MAX_REQUESTS ? parseInt(process.env.RATE_LIMIT_MAX_REQUESTS, 10) : undefined,

    // Logs
    logLevel: process.env.LOG_LEVEL,
    logFile: process.env.LOG_FILE,

    // RGPD
    dataRetentionDays: process.env.DATA_RETENTION_DAYS ? parseInt(process.env.DATA_RETENTION_DAYS, 10) : undefined,
    anonymizationDelayDays: process.env.ANONYMIZATION_DELAY_DAYS ? parseInt(process.env.ANONYMIZATION_DELAY_DAYS, 10) : undefined,

    // Développement
    enableSwagger: process.env.ENABLE_SWAGGER === 'true',
    enablePrismaStudio: process.env.ENABLE_PRISMA_STUDIO === 'true'
  };

  try {
    return configSchema.parse(rawConfig);
  } catch (error) {
    if (error instanceof z.ZodError) {
      const missingVars = error.errors.map(err => `${err.path.join('.')}: ${err.message}`).join('\n');
      throw new Error(`Configuration invalide:\n${missingVars}`);
    }
    throw error;
  }
};

// Export de la configuration validée
export const config = parseConfig();

// Types pour TypeScript
export type Config = z.infer<typeof configSchema>;

// Utilitaires de configuration
export const isDevelopment = config.nodeEnv === 'development';
export const isProduction = config.nodeEnv === 'production';
export const isTest = config.nodeEnv === 'test';