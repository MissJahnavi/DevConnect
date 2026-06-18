import mongoose from 'mongoose';

const ApplicationSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: true,
    },
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    role: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      minlength: 20,
      maxlength: 500,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

ApplicationSchema.index({ project: 1, applicant: 1 }, { unique: true });
ApplicationSchema.index({ project: 1 });
ApplicationSchema.index({ applicant: 1 });

export default mongoose.models.Application || mongoose.model('Application', ApplicationSchema);
