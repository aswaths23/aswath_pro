import { Router } from 'express';
import {
  getAllUsers,
  getAllProjects,
  deleteProjectAsAdmin,
} from '../controllers/adminController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect, authorizeRoles('admin'));

router.get('/users', getAllUsers);
router.get('/projects', getAllProjects);
router.delete('/projects/:id', deleteProjectAsAdmin);

export default router;
