import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
r.post('/auth/register', async (q, s) => {
  const b = q.body,
    role = b.role;
  if (!['student', 'employer'].includes(role)) throw err(400, 'Choose student or employer');
  if (!str(b.name) || !/^\S+@\S+\.\S+$/.test(str(b.email))) throw err(400, 'Enter a valid name and email');
  if (str(b.password).length < 8) throw err(400, 'Password needs at least 8 characters');
  if (role === 'student' && !str(b.universityId)) throw err(400, 'University ID is required');
  const u = await User.create({
    ...pick(b, ['name', 'universityId', 'email', 'department', 'course', 'semester']),
    role,
    passwordHash: await bcrypt.hash(b.password, 10),
    accountStatus: role === 'employer' ? 'pending' : 'active',
  });
  emit();
  s.status(201).json({ token: sign(u), user: pub(u) });
});
r.post('/auth/login', async (q, s) => {
  const id = str(q.body.email).toLowerCase(),
    u = await User.findOne({ $or: [{ email: id }, { universityId: str(q.body.email) }] });
  if (
    !u ||
    !(await bcrypt.compare(String(q.body.password || ''), u.passwordHash)) ||
    u.accountStatus === 'suspended'
  )
    throw err(401, 'Incorrect email/ID or password');
  s.json({ token: sign(u), user: pub(u) });
});
r.get('/auth/me', auth(), (q, s) => s.json(pub(q.user)));
r.put('/auth/profile', auth(), async (q, s) => {
  const b = pick(q.body, ['name', 'course', 'semester', 'department', 'profileImage']);
  if (
    b.profileImage &&
    (!/^data:image\/(jpeg|png|webp);base64,/.test(b.profileImage) || b.profileImage.length > 300000)
  )
    throw err(400, 'Photo must be a JPG, PNG or WebP under 200 KB');
  if (b.name !== undefined && !str(b.name)) throw err(400, 'Name is required');
  Object.assign(q.user, b);
  await q.user.save();
  s.json(pub(q.user));
});
r.put('/auth/password', auth(), async (q, s) => {
  if (!(await bcrypt.compare(String(q.body.current || ''), q.user.passwordHash)))
    throw err(400, 'Current password is wrong');
  if (str(q.body.next).length < 8) throw err(400, 'New password needs at least 8 characters');
  q.user.passwordHash = await bcrypt.hash(q.body.next, 10);
  await q.user.save();
  s.json({ ok: true });
});
export default r;
