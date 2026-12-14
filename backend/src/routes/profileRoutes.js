import { Router } from 'express';
import {
  getMyProfile,
  updateMyProfile,
  getFreelancerProfileByUserId,
} from '../controllers/profileController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/me', protect, authorizeRoles('freelancer'), getMyProfile);
router.put('/me', protect, authorizeRoles('freelancer'), updateMyProfile);
router.get('/:userId', protect, getFreelancerProfileByUserId);

export default router;
