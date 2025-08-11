import { Request, Response, NextFunction } from 'express';
import { loggers } from '../utils/logger';

interface ExtendedRequest extends Request {
  startTime?: number;
}

export const requestLogger = (req: ExtendedRequest, res: Response, next: NextFunction): void => {
  // Marquer le début de la requête
  req.startTime = Date.now();

  // Informations de base de la requête
  const requestInfo = {
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    referer: req.get('Referer'),
    requestId: generateRequestId()
  };

  // Logger la requête entrante
  loggers.request.info('Requête entrante', requestInfo);

  // Intercepter la réponse
  const originalSend = res.send;
  res.send = function(body) {
    const duration = req.startTime ? Date.now() - req.startTime : 0;
    
    const responseInfo = {
      ...requestInfo,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
      contentLength: res.get('Content-Length') || body?.length || 0
    };

    // Logger selon le code de statut
    if (res.statusCode >= 500) {
      loggers.request.error('Erreur serveur', responseInfo);
    } else if (res.statusCode >= 400) {
      loggers.request.warn('Erreur client', responseInfo);
    } else if (res.statusCode >= 300) {
      loggers.request.info('Redirection', responseInfo);
    } else {
      loggers.request.info('Réponse réussie', responseInfo);
    }

    // Appeler la méthode send originale
    return originalSend.call(this, body);
  };

  next();
};

// Générateur d'ID de requête unique
const generateRequestId = (): string => {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

// Middleware pour ajouter l'ID de requête aux headers
export const addRequestId = (req: Request, res: Response, next: NextFunction): void => {
  const requestId = generateRequestId();
  res.setHeader('X-Request-ID', requestId);
  (req as any).requestId = requestId;
  next();
};