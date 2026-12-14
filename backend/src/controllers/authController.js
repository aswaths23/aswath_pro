import { validationResult } from 'express-validator';
import User from '../models/User.js';
import FreelancerProfile from '../models/FreelancerProfile.js';
import { generateToken } from '../utils/generateToken.js';

function formatUser(user) {
  return {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    bio: user.bio,
    company: user.company,
  };
}

export async function register(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      return next(new Error(errors.array()[0].msg));
    }

    const { name, email, password, role } = req.body;
    const existing = await User.findOne({ email });
    if (existing) {
      res.status(400);
      return next(new Error('Email is already registered'));
    }

    const user = await User.create({ name, email, password, role });
    if (role === 'freelancer') {
      await FreelancerProfile.create({ user: user._id });
    }

    const token = generateToken(user._id, user.role);
    res.status(201).json({ token, user: formatUser(user) });
  } catch (err) {
    next(err);
  }
}

export async function login(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400);
      return next(new Error(errors.array()[0].msg));
    }

    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      res.status(401);
      return next(new Error('Invalid email or password'));
    }

    const token = generateToken(user._id, user.role);
    res.json({ token, user: formatUser(user) });
  } catch (err) {
    next(err);
  }
}

export async function getMe(req, res) {
  res.json({ user: formatUser(req.user) });
}
