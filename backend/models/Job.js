import mongoose from 'mongoose';
const { Schema, model } = mongoose,
  ref = (n) => ({ type: Schema.Types.ObjectId, ref: n });
const opt = { timestamps: true };
export const Job = model(
  'Job',
  new Schema(
    {
      title: { type: String, required: true, trim: true },
      description: { type: String, required: true },
      department: { ...ref('Department'), required: true },
      category: {
        type: String,
        enum: ['Technical', 'Event', 'Administrative', 'Research', 'Other'],
        default: 'Other',
      },
      type: { type: String, default: 'Part-time' },
      hourlyRate: { type: Number, required: true, min: 0 },
      weeklyHours: { type: Number, required: true, min: 1, max: 40 },
      vacancies: { type: Number, required: true, min: 1 },
      eligibility: String,
      location: { type: String, default: 'LPU Campus' },
      employerId: { ...ref('User'), index: true },
      supervisorId: { ...ref('User'), required: true },
      status: { type: String, enum: ['open', 'closed'], default: 'open', index: true },
      applicationDeadline: Date,
    },
    opt,
  ),
);
