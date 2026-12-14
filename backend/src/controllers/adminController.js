import User from '../models/User.js';
import Project from '../models/Project.js';

export async function getAllUsers(_req, res, next) {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    next(err);
  }
}

export async function getAllProjects(_req, res, next) {
  try {
    const projects = await Project.find()
      .populate('client', 'name email')
      .sort({ createdAt: -1 });
    res.json({ projects });
  } catch (err) {
    next(err);
  }
}

export async function deleteProjectAsAdmin(req, res, next) {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      res.status(404);
      return next(new Error('Project not found'));
    }
    res.json({ message: 'Project deleted by admin' });
  } catch (err) {
    next(err);
  }
}
