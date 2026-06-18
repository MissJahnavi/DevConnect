import mongoose from 'mongoose';

const ProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      maxlength: 3000,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    techStack: {
      type: [String],
      validate: {
        validator: function (arr) {
          return Array.isArray(arr) && arr.length >= 1;
        },
        message: 'At least one technology is required.',
      },
      required: true,
    },
    rolesNeeded: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'completed'],
      default: 'open',
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    githubUrl: {
      type: String,
      default: '',
    },
    liveUrl: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

ProjectSchema.index({ title: 'text', description: 'text' });
ProjectSchema.index({ status: 1 });
ProjectSchema.index({ techStack: 1 });
ProjectSchema.index({ owner: 1 });

export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);
