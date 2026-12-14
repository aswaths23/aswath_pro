import { Router } from 'express';
import { body } from 'express-validator';
import {
  submitApplication,
  getMyApplications,
  getProjectApplications,
  updateApplicationStatus,
} from '../controllers/applicationController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.post(
  '/',
  protect,
  authorizeRoles('freelancer'),
  [
    body('projectId').notEmpty().withMessage('Project ID is required'),
    body('coverLetter').trim().notEmpty().withMessage('Cover letter is required'),
    body('bidAmount')
      .isFloat({ min: 1 })
      .withMessage('Bid amount must be a positive number'),
    body('estimatedDays')
      .isInt({ min: 1 })
      .withMessage('Estimated days must be at least 1'),
  ],
  submitApplication
);

router.get('/my', protect, authorizeRoles('freelancer'), getMyApplications);
router.get(
  '/project/:projectId',
  protect,
  authorizeRoles('client'),
  getProjectApplications
);
router.patch(
  '/:id/status',
  protect,
  authorizeRoles('client'),
  updateApplicationStatus
);

export default router;
