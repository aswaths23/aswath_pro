import mongoose from 'mongoose';

const freelancerProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    title: { type: String, default: '', trim: true },
    skills: [{ type: String, trim: true }],
    hourlyRate: { type: Number, min: 0, default: 0 },
    experience: { type: String, default: '' },
    portfolioLinks: [{ type: String, trim: true }],
  },
  { timestamps: true }
);

export default mongoose.model('FreelancerProfile', freelancerProfileSchema);
