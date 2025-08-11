import winston from 'winston';
import { config } from '../config/config';

// Formats personnalisés
const customFormat = winston.format.combine(
  winston.format.timestamp({
    format: 'YYYY-MM-DD HH:mm:ss'
  }),
  winston.format.errors({ stack: true }),
  winston.format.json(),
  winston.format.prettyPrint()
);

const consoleFormat = winston.format.combine(
  winston.format.colorize(),
  winston.format.timestamp({
    format: 'HH:mm:ss'
  }),
  winston.format.printf(({ level, message, timestamp, ...meta }) => {
    let metaStr = '';
    if (Object.keys(meta).length > 0) {
      metaStr = ` ${JSON.stringify(meta)}`;
    }
    return `${timestamp} [${level}]: ${message}${metaStr}`;
  })
);

// Configuration des transports
const transports: winston.transport[] = [
  // Console (toujours actif en développement)
  new winston.transports.Console({
    level: config.nodeEnv === 'production' ? 'warn' : 'debug',
    format: consoleFormat
  })
];

// Fichier de log en production
if (config.nodeEnv === 'production') {
  transports.push(
    new winston.transports.File({
      filename: config.logFile,
      level: config.logLevel,
      format: customFormat,
      maxsize: 10 * 1024 * 1024, // 10MB
      maxFiles: 5,
      tailable: true
    })
  );

  // Fichier séparé pour les erreurs
  transports.push(
    new winston.transports.File({
      filename: config.logFile.replace('.log', '-error.log'),
      level: 'error',
      format: customFormat,
      maxsize: 10 * 1024 * 1024,
      maxFiles: 5,
      tailable: true
    })
  );
}

// Création du logger
export const logger = winston.createLogger({
  level: config.logLevel,
  format: customFormat,
  transports,
  // Gestion des exceptions non capturées
  exceptionHandlers: [
    new winston.transports.File({
      filename: 'logs/exceptions.log'
    })
  ],
  // Gestion des rejets de promesses non capturés
  rejectionHandlers: [
    new winston.transports.File({
      filename: 'logs/rejections.log'
    })
  ]
});

// En développement, ne pas sortir sur les exceptions
if (config.nodeEnv !== 'production') {
  logger.exitOnError = false;
}

// Utilitaires de logging spécialisés
export const loggers = {
  // Logger pour les requêtes HTTP
  request: logger.child({ service: 'http' }),
  
  // Logger pour la base de données
  database: logger.child({ service: 'database' }),
  
  // Logger pour l'authentification
  auth: logger.child({ service: 'auth' }),
  
  // Logger pour les paiements
  payment: logger.child({ service: 'payment' }),
  
  // Logger pour les emails
  email: logger.child({ service: 'email' }),
  
  // Logger pour les uploads
  upload: logger.child({ service: 'upload' }),
  
  // Logger pour les tâches en arrière-plan
  job: logger.child({ service: 'background-job' }),
  
  // Logger pour les métriques
  metrics: logger.child({ service: 'metrics' }),
  
  // Logger pour la sécurité
  security: logger.child({ service: 'security' })
};

// Types pour TypeScript
export type Logger = typeof logger;
export type ServiceLogger = typeof loggers.request;