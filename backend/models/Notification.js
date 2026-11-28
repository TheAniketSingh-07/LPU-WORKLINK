import mongoose from 'mongoose';
const { Schema, model } = mongoose,
  ref = (n) => ({ type: Schema.Types.ObjectId, ref: n });
const opt = { timestamps: true };
export const Notification = model(
  'Notification',
  new Schema(
    {
      userId: { ...ref('User'), index: true },
      title: String,
      message: String,
      read: { type: Boolean, default: false },
    },
    opt,
  ),
);
