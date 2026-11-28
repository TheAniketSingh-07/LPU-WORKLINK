import mongoose from 'mongoose';
const { Schema, model } = mongoose,
  ref = (n) => ({ type: Schema.Types.ObjectId, ref: n });
const opt = { timestamps: true };
export const User = model(
  'User',
  new Schema(
    {
      name: { type: String, required: true, trim: true },
      universityId: { type: String, trim: true, index: true },
      email: { type: String, required: true, unique: true, lowercase: true, trim: true },
      passwordHash: { type: String, required: true },
      role: { type: String, enum: ['student', 'employer', 'supervisor', 'admin'], required: true },
      department: ref('Department'),
      course: String,
      semester: String,
      profileImage: String,
      accountStatus: { type: String, enum: ['active', 'pending', 'suspended'], default: 'active' },
    },
    opt,
  ),
);
