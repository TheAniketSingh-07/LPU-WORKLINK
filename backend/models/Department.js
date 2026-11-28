import mongoose from 'mongoose';
const { Schema, model } = mongoose,
  ref = (n) => ({ type: Schema.Types.ObjectId, ref: n });
const opt = { timestamps: true };
export const Department = model(
  'Department',
  new Schema(
    {
      name: { type: String, required: true, unique: true, trim: true },
      description: String,
      contactEmail: String,
      status: { type: String, enum: ['active', 'inactive'], default: 'active' },
    },
    opt,
  ),
);
