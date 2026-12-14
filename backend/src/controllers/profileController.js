import FreelancerProfile from '../models/FreelancerProfile.js';

export async function getMyProfile(req, res, next) {
  try {
    let profile = await FreelancerProfile.findOne({ user: req.user._id }).populate(
      'user',
      'name email'
    );
    if (!profile) {
      profile = await FreelancerProfile.create({ user: req.user._id });
      profile = await profile.populate('user', 'name email');
    }
    res.json({ profile });
  } catch (err) {
    next(err);
  }
}

export async function updateMyProfile(req, res, next) {
  try {
    const { title, skills, hourlyRate, experience, portfolioLinks } = req.body;

    const profile = await FreelancerProfile.findOneAndUpdate(
      { user: req.user._id },
      {
        ...(title !== undefined && { title }),
        ...(skills !== undefined && { skills }),
        ...(hourlyRate !== undefined && { hourlyRate: Number(hourlyRate) }),
        ...(experience !== undefined && { experience }),
        ...(portfolioLinks !== undefined && { portfolioLinks }),
      },
      { new: true, upsert: true, runValidators: true }
    ).populate('user', 'name email');

    res.json({ profile });
  } catch (err) {
    next(err);
  }
}

export async function getFreelancerProfileByUserId(req, res, next) {
  try {
    const profile = await FreelancerProfile.findOne({
      user: req.params.userId,
    }).populate('user', 'name email');

    if (!profile) {
      res.status(404);
      return next(new Error('Freelancer profile not found'));
    }

    res.json({ profile });
  } catch (err) {
    next(err);
  }
}
