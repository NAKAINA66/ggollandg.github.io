import { Router } from 'express';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

/**
 * @route   GET /api/v1/jobs
 * @desc    Lister les emplois avec filtres
 * @access  Public
 */
router.get('/',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la recherche d'emplois
    res.status(200).json({
      success: true,
      data: {
        jobs: [],
        pagination: {
          page: 1,
          limit: 20,
          total: 0,
          totalPages: 0
        }
      }
    });
  })
);

/**
 * @route   POST /api/v1/jobs
 * @desc    Créer un nouvel emploi
 * @access  Private (Employer)
 */
router.post('/',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la création d'emplois
    res.status(201).json({
      success: true,
      message: 'Emploi créé avec succès'
    });
  })
);

/**
 * @route   GET /api/v1/jobs/:id
 * @desc    Récupérer un emploi par ID
 * @access  Public
 */
router.get('/:id',
  asyncHandler(async (req, res) => {
    // TODO: Implémenter la récupération d'un emploi
    res.status(200).json({
      success: true,
      data: {
        job: {
          id: req.params.id,
          title: 'Emploi exemple'
        }
      }
    });
  })
);

export { router as jobRoutes };