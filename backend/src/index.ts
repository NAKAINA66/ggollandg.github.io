import 'express-async-errors';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import { config } from './config/config';
import { logger } from './utils/logger';
import { errorHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/requestLogger';
import { authRoutes } from './routes/authRoutes';
import { userRoutes } from './routes/userRoutes';
import { jobRoutes } from './routes/jobRoutes';
import { applicationRoutes } from './routes/applicationRoutes';
import { missionRoutes } from './routes/missionRoutes';
import { paymentRoutes } from './routes/paymentRoutes';

const app = express();

// Middleware de sécurité
app.use(helmet());
app.use(cors({
  origin: config.corsOrigin,
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimitWindowMs,
  max: config.rateLimitMaxRequests,
  message: {
    error: 'Trop de requêtes, veuillez réessayer plus tard'
  }
});
app.use(limiter);

// Middleware de parsing
app.use(compression());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging des requêtes
app.use(requestLogger);

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    version: process.env.npm_package_version || '1.0.0',
    environment: config.nodeEnv
  });
});

// Routes API
const apiRouter = express.Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/users', userRoutes);
apiRouter.use('/jobs', jobRoutes);
apiRouter.use('/applications', applicationRoutes);
apiRouter.use('/missions', missionRoutes);
apiRouter.use('/payments', paymentRoutes);

app.use(`/api/${config.apiVersion}`, apiRouter);

// Route 404
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route non trouvée',
    path: req.originalUrl
  });
});

// Gestionnaire d'erreurs global
app.use(errorHandler);

// Démarrage du serveur
const startServer = async () => {
  try {
    const server = app.listen(config.port, () => {
      logger.info(`🚀 Serveur ZENJOB démarré sur le port ${config.port}`);
      logger.info(`📊 Environnement: ${config.nodeEnv}`);
      logger.info(`🔗 API URL: http://localhost:${config.port}/api/${config.apiVersion}`);
      
      if (config.nodeEnv === 'development') {
        logger.info(`📖 Health check: http://localhost:${config.port}/health`);
      }
    });

    // Gestion gracieuse de l'arrêt
    const gracefulShutdown = (signal: string) => {
      logger.info(`${signal} reçu, arrêt gracieux du serveur...`);
      server.close(() => {
        logger.info('Serveur fermé');
        process.exit(0);
      });
    };

    process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
    process.on('SIGINT', () => gracefulShutdown('SIGINT'));

  } catch (error) {
    logger.error('Erreur lors du démarrage du serveur:', error);
    process.exit(1);
  }
};

// Gestion des erreurs non capturées
process.on('unhandledRejection', (reason, promise) => {
  logger.error('Rejet de promesse non géré:', { reason, promise });
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  logger.error('Exception non capturée:', error);
  process.exit(1);
});

startServer();