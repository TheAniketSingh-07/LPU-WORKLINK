import jwt from 'jsonwebtoken';
import { Notification } from '../models/index.js';
import { emit } from './realtime.js';

export const err = (status, message) => Object.assign(new Error(message), { status });
export const sign = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
export const pub = (u) => {
  const o = u.toObject();
  delete o.passwordHash;
  return o;
};
export const pick = (o, ks) => Object.fromEntries(ks.filter((k) => o[k] !== undefined).map((k) => [k, o[k]]));
export const str = (v) => (typeof v === 'string' ? v.trim() : '');
// Saves a notification and pushes a live "refresh" to that user's open browser tabs
export const notify = async (userId, title, message) => {
  await Notification.create({ userId, title, message });
  emit(userId);
};
export const sum = (a, k) => a.reduce((s, x) => s + x[k], 0);
export const earn = (a) => a.reduce((s, x) => s + x.totalHours * (x.rate || 0), 0);
// Normalises any date to the Monday (UTC) of its week
export const monday = (d) => {
  const x = new Date(d);
  x.setUTCHours(0, 0, 0, 0);
  x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7));
  return x;
};
