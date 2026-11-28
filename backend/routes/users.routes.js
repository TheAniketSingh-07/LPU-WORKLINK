import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
r.get('/users/supervisors', auth('employer', 'admin'), async (q, s) =>
  s.json(await User.find({ role: 'supervisor', accountStatus: 'active' }).select('name email')),
);
r.get('/admin/users', auth('admin'), async (q, s) =>
  s.json(
    await User.find(q.query.role ? { role: String(q.query.role) } : {})
      .select('-passwordHash')
      .populate('department', 'name')
      .sort('-createdAt')
      .limit(200),
  ),
);
r.post('/admin/users', auth('admin'), async (q, s) => {
  const b = q.body;
  if (!['supervisor', 'admin'].includes(b.role) || str(b.password).length < 8)
    throw err(400, 'Role and an 8+ character password are required');
  const u = await User.create({
    ...pick(b, ['name', 'email', 'department', 'universityId']),
    role: b.role,
    passwordHash: await bcrypt.hash(b.password, 10),
  });
  s.status(201).json(pub(u));
});
r.put('/admin/users/:id', auth('admin'), async (q, s) => {
  if (!['active', 'pending', 'suspended'].includes(q.body.accountStatus)) throw err(400, 'Invalid status');
  const u = await User.findByIdAndUpdate(q.params.id, { accountStatus: q.body.accountStatus }, { new: true });
  if (u) await notify(u._id, 'Account update', 'Your account is now ' + u.accountStatus + '.');
  emit();
  s.json(u && pub(u));
});
r.put('/admin/users/:id/password', auth('admin'), async (q, s) => {
  if (str(q.body.password).length < 8) throw err(400, 'Password needs at least 8 characters');
  await User.findByIdAndUpdate(q.params.id, { passwordHash: await bcrypt.hash(q.body.password, 10) });
  s.json({ ok: true });
});
export default r;
