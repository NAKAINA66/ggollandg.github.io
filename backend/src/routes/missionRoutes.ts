import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

/**
 * @route   GET /api/v1/missions
 * @desc    Lister les missions de l'utilisateur
 * @access  Private
 */
router.get('/',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la récupération des missions
    res.status(200).json({
      success: true,
      data: {
        missions: []
      }
    });
  })
);

/**
 * @route   POST /api/v1/missions/:id/time-tracking
 * @desc    Soumettre les heures travaillées
 * @access  Private (Candidate)
 */
router.post('/:id/time-tracking',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la soumission des heures
    res.status(201).json({
      success: true,
      message: 'Heures soumises avec succès'
    });
  })
);

export { router as missionRoutes };