import mongoose from 'mongoose';
const { Schema, model } = mongoose,
  ref = (n) => ({ type: Schema.Types.ObjectId, ref: n });
const opt = { timestamps: true };
const t = new Schema(
  {
    studentId: { ...ref('User'), required: true },
    jobId: { ...ref('Job'), required: true },
    weekStart: { type: Date, required: true },
    weekEnd: Date,
    dailyEntries: [{ date: Date, hours: { type: Number, min: 0, max: 24 } }],
    totalHours: { type: Number, min: 0 },
    rate: Number,
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    supervisorId: ref('User'),
    supervisorRemarks: String,
    approvedAt: Date,
  },
  opt,
);
t.index({ studentId: 1, jobId: 1, weekStart: 1 }, { unique: true });
export const Timesheet = model('Timesheet', t);
