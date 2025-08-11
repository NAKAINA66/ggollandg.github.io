import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../utils/logger';
import { config } from '../config/config';

// Types d'erreurs personnalisées
export class AppError extends Error {
  public statusCode: number;
  public isOperational: boolean;
  public code?: string;

  constructor(message: string, statusCode: number = 500, code?: string) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    this.code = code;

    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends AppError {
  constructor(message: string, code?: string) {
    super(message, 400, code);
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Non authentifié') {
    super(message, 401, 'AUTHENTICATION_ERROR');
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Non autorisé') {
    super(message, 403, 'AUTHORIZATION_ERROR');
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Ressource non trouvée') {
    super(message, 404, 'NOT_FOUND');
  }
}

export class ConflictError extends AppError {
  constructor(message: string) {
    super(message, 409, 'CONFLICT');
  }
}

export class RateLimitError extends AppError {
  constructor(message: string = 'Trop de requêtes') {
    super(message, 429, 'RATE_LIMIT_EXCEEDED');
  }
}

// Gestionnaire d'erreurs principal
export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  let statusCode = 500;
  let message = 'Erreur interne du serveur';
  let code = 'INTERNAL_SERVER_ERROR';
  let details: any = undefined;

  // Gestion des différents types d'erreurs
  if (error instanceof AppError) {
    statusCode = error.statusCode;
    message = error.message;
    code = error.code || 'APPLICATION_ERROR';
  } else if (error instanceof ZodError) {
    statusCode = 400;
    message = 'Données invalides';
    code = 'VALIDATION_ERROR';
    details = error.errors.map(err => ({
      field: err.path.join('.'),
      message: err.message,
      code: err.code
    }));
  } else if (error.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Token invalide';
    code = 'INVALID_TOKEN';
  } else if (error.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Token expiré';
    code = 'TOKEN_EXPIRED';
  } else if (error.name === 'MulterError') {
    statusCode = 400;
    if (error.message.includes('File too large')) {
      message = 'Fichier trop volumineux';
      code = 'FILE_TOO_LARGE';
    } else if (error.message.includes('Unexpected field')) {
      message = 'Champ de fichier inattendu';
      code = 'UNEXPECTED_FILE_FIELD';
    } else {
      message = 'Erreur de téléchargement de fichier';
      code = 'FILE_UPLOAD_ERROR';
    }
  } else if (error.name === 'SyntaxError' && 'body' in error) {
    statusCode = 400;
    message = 'JSON malformé';
    code = 'INVALID_JSON';
  }

  // Log de l'erreur
  const logData = {
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack,
      code
    },
    request: {
      method: req.method,
      url: req.originalUrl,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      userId: (req as any).user?.id
    },
    statusCode
  };

  if (statusCode >= 500) {
    logger.error('Erreur serveur:', logData);
  } else if (statusCode >= 400) {
    logger.warn('Erreur client:', logData);
  }

  // Réponse d'erreur
  const errorResponse: any = {
    success: false,
    error: {
      code,
      message,
      statusCode
    }
  };

  // Ajouter les détails en développement ou pour les erreurs de validation
  if (config.nodeEnv === 'development' || details) {
    if (details) {
      errorResponse.error.details = details;
    }
    if (config.nodeEnv === 'development' && error.stack) {
      errorResponse.error.stack = error.stack;
    }
  }

  // Ajouter un ID d'erreur pour le tracking
  const errorId = `err_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  errorResponse.error.id = errorId;

  res.status(statusCode).json(errorResponse);
};

// Middleware pour capturer les erreurs 404
export const notFoundHandler = (req: Request, res: Response, next: NextFunction): void => {
  const error = new NotFoundError(`Route ${req.originalUrl} non trouvée`);
  next(error);
};

// Wrapper pour les fonctions async
export const asyncHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Utilitaires pour lancer des erreurs
export const throwIfNotFound = (item: any, message: string = 'Ressource non trouvée') => {
  if (!item) {
    throw new NotFoundError(message);
  }
  return item;
};

export const throwIfUnauthorized = (condition: boolean, message?: string) => {
  if (!condition) {
    throw new AuthorizationError(message);
  }
};

export const throwIfExists = (item: any, message: string) => {
  if (item) {
    throw new ConflictError(message);
  }
};