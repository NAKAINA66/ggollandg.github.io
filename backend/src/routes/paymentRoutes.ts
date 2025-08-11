import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

/**
 * @route   GET /api/v1/payments/history
 * @desc    Historique des paiements
 * @access  Private
 */
router.get('/history',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter l'historique des paiements
    res.status(200).json({
      success: true,
      data: {
        payments: []
      }
    });
  })
);

/**
 * @route   GET /api/v1/payments/documents
 * @desc    Documents de paiement (fiches de paie)
 * @access  Private
 */
router.get('/documents',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la récupération des documents
    res.status(200).json({
      success: true,
      data: {
        documents: []
      }
    });
  })
);

export { router as paymentRoutes };