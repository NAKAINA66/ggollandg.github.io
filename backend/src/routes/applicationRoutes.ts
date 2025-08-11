import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

/**
 * @route   POST /api/v1/applications
 * @desc    Soumettre une candidature
 * @access  Private (Candidate)
 */
router.post('/',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la soumission de candidature
    res.status(201).json({
      success: true,
      message: 'Candidature soumise avec succès'
    });
  })
);

/**
 * @route   GET /api/v1/applications
 * @desc    Lister les candidatures de l'utilisateur
 * @access  Private
 */
router.get('/',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la récupération des candidatures
    res.status(200).json({
      success: true,
      data: {
        applications: []
      }
    });
  })
);

export { router as applicationRoutes };