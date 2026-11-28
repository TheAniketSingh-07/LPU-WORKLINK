import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
r.get('/notifications', auth(), async (q, s) =>
  s.json(await Notification.find({ userId: q.user._id }).sort('-createdAt').limit(30)),
);
r.put('/notifications/read', auth(), async (q, s) => {
  await Notification.updateMany({ userId: q.user._id }, { read: true });
  s.json({ ok: true });
});
export default r;
