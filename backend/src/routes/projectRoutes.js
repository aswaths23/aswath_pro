import { Router } from 'express';
import { body } from 'express-validator';
import {
  createProject,
  getProjects,
  getMyProjects,
  getProjectById,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getProjects);
router.get('/my', protect, authorizeRoles('client'), getMyProjects);
router.get('/:id', getProjectById);

router.post(
  '/',
  protect,
  authorizeRoles('client'),
  [
    body('title').trim().notEmpty().withMessage('Title is required'),
    body('description').trim().notEmpty().withMessage('Description is required'),
    body('category').trim().notEmpty().withMessage('Category is required'),
    body('budget')
      .isFloat({ min: 1 })
      .withMessage('Budget must be a positive number'),
  ],
  createProject
);

router.put('/:id', protect, authorizeRoles('client'), updateProject);
router.delete('/:id', protect, authorizeRoles('client'), deleteProject);

export default router;
