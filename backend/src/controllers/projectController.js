import { validationResult } from 'express-validator';
import Project from '../models/Project.js';

export async function createProject(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      return next(new Error(errors.array()[0].msg));
    }

    const { title, description, category, budget, skillsRequired, deadline } =
      req.body;

    const project = await Project.create({
      client: req.user._id,
      title,
      description,
      category,
      budget: Number(budget),
      skillsRequired: Array.isArray(skillsRequired) ? skillsRequired : [],
      deadline: deadline || undefined,
    });

    res.status(201).json({ project });
  } catch (err) {
    next(err);
  }
}

export async function getProjects(req, res, next) {
  try {
    const { search, category, status, minBudget, maxBudget } = req.query;
    const filter = {};

    filter.status = status || 'open';

    if (category) {
      filter.category = category;
    }

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (minBudget || maxBudget) {
      filter.budget = {};
      if (minBudget) filter.budget.$gte = Number(minBudget);
      if (maxBudget) filter.budget.$lte = Number(maxBudget);
    }

    const projects = await Project.find(filter)
      .populate('client', 'name company')
      .sort({ createdAt: -1 });

    res.json({ projects });
  } catch (err) {
    next(err);
  }
}

export async function getMyProjects(req, res, next) {
  try {
    const projects = await Project.find({ client: req.user._id })
      .populate('hiredFreelancer', 'name email')
      .sort({ createdAt: -1 });

    res.json({ projects });
  } catch (err) {
    next(err);
  }
}

export async function getProjectById(req, res, next) {
  try {
    const project = await Project.findById(req.params.id)
      .populate('client', 'name email company')
      .populate('hiredFreelancer', 'name email');

    if (!project) {
      res.status(404);
      return next(new Error('Project not found'));
    }

    res.json({ project });
  } catch (err) {
    next(err);
  }
}

export async function updateProject(req, res, next) {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404);
      return next(new Error('Project not found'));
    }

    if (project.client.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error('Not authorized to update this project'));
    }

    const allowedFields = [
      'title',
      'description',
      'category',
      'budget',
      'skillsRequired',
      'deadline',
      'status',
    ];
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        project[field] = req.body[field];
      }
    }

    await project.save();
    res.json({ project });
  } catch (err) {
    next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      res.status(404);
      return next(new Error('Project not found'));
    }

    if (project.client.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error('Not authorized to delete this project'));
    }

    await project.deleteOne();
    res.json({ message: 'Project deleted' });
  } catch (err) {
    next(err);
  }
}
