import mongoose from 'mongoose';
const { Schema, model } = mongoose,
  ref = (n) => ({ type: Schema.Types.ObjectId, ref: n });
const opt = { timestamps: true };
const a = new Schema(
  {
    studentId: { ...ref('User'), required: true },
    jobId: { ...ref('Job'), required: true },
    status: {
      type: String,
      enum: ['applied', 'under_review', 'shortlisted', 'selected', 'rejected'],
      default: 'applied',
    },
    employerRemarks: String,
  },
  { timestamps: { createdAt: 'appliedAt' } },
);
a.index({ studentId: 1, jobId: 1 }, { unique: true });
export const Application = model('Application', a);
