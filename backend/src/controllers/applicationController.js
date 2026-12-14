import { validationResult } from 'express-validator';
import Application from '../models/Application.js';
import Project from '../models/Project.js';

export async function submitApplication(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      return next(new Error(errors.array()[0].msg));
    }

    const { projectId, coverLetter, bidAmount, estimatedDays } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404);
      return next(new Error('Project not found'));
    }
    if (project.status !== 'open') {
      res.status(400);
      return next(new Error('This project is no longer accepting proposals'));
    }

    const existing = await Application.findOne({
      project: projectId,
      freelancer: req.user._id,
    });
    if (existing) {
      res.status(400);
      return next(new Error('You have already applied to this project'));
    }

    const application = await Application.create({
      project: projectId,
      freelancer: req.user._id,
      coverLetter,
      bidAmount: Number(bidAmount),
      estimatedDays: Number(estimatedDays),
    });

    res.status(201).json({ application });
  } catch (err) {
    next(err);
  }
}

export async function getMyApplications(req, res, next) {
  try {
    const applications = await Application.find({ freelancer: req.user._id })
      .populate('project', 'title category budget status')
      .sort({ createdAt: -1 });

    res.json({ applications });
  } catch (err) {
    next(err);
  }
}

export async function getProjectApplications(req, res, next) {
  try {
    const project = await Project.findById(req.params.projectId);
    if (!project) {
      res.status(404);
      return next(new Error('Project not found'));
    }
    if (project.client.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error('Not authorized to view applications for this project'));
    }

    const applications = await Application.find({
      project: req.params.projectId,
    })
      .populate('freelancer', 'name email')
      .sort({ createdAt: -1 });

    res.json({ applications });
  } catch (err) {
    next(err);
  }
}

export async function updateApplicationStatus(req, res, next) {
  try {
    const { status } = req.body;
    if (!['accepted', 'rejected'].includes(status)) {
      res.status(400);
      return next(new Error('Status must be accepted or rejected'));
    }

    const application = await Application.findById(req.params.id).populate(
      'project'
    );
    if (!application) {
      res.status(404);
      return next(new Error('Application not found'));
    }

    if (application.project.client.toString() !== req.user._id.toString()) {
      res.status(403);
      return next(new Error('Not authorized to update this application'));
    }

    application.status = status;
    await application.save();

    if (status === 'accepted') {
      await Project.findByIdAndUpdate(application.project._id, {
        status: 'in_progress',
        hiredFreelancer: application.freelancer,
      });
      await Application.updateMany(
        {
          project: application.project._id,
          _id: { $ne: application._id },
          status: 'pending',
        },
        { status: 'rejected' }
      );
    }

    res.json({ application });
  } catch (err) {
    next(err);
  }
}
