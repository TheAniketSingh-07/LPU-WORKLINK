import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
const JF = [
  'title',
  'description',
  'department',
  'category',
  'type',
  'hourlyRate',
  'weeklyHours',
  'vacancies',
  'eligibility',
  'location',
  'supervisorId',
  'applicationDeadline',
];
r.get('/jobs', auth(), async (q, s) => {
  const f = {
      status: 'open',
      $or: [{ applicationDeadline: null }, { applicationDeadline: { $gte: new Date() } }],
    },
    x = q.query;
  if (str(x.q)) f.title = new RegExp(str(x.q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  if (str(x.department)) f.department = str(x.department);
  if (str(x.category)) f.category = str(x.category);
  s.json(await Job.find(f).populate('department', 'name').sort('-createdAt').limit(100));
});
r.get('/jobs/mine', auth('employer', 'admin'), async (q, s) =>
  s.json(
    await Job.find(q.user.role === 'admin' ? {} : { employerId: q.user._id })
      .populate('department', 'name')
      .sort('-createdAt'),
  ),
);
r.get('/jobs/:id', auth(), async (q, s) => {
  const j = await Job.findById(q.params.id).populate('department', 'name').populate('employerId', 'name');
  if (!j) throw err(404, 'Job not found');
  s.json(j);
});
r.post('/jobs', auth('employer'), async (q, s) => {
  if (q.user.accountStatus !== 'active') throw err(403, 'Your employer account is awaiting admin approval');
  const sup = await User.findOne({ _id: q.body.supervisorId, role: 'supervisor' });
  if (!sup) throw err(400, 'Select a supervisor');
  const job = await Job.create({ ...pick(q.body, JF), employerId: q.user._id });
  emit();
  s.status(201).json(job);
});
r.put('/jobs/:id', auth('employer', 'admin'), async (q, s) => {
  const j = await Job.findById(q.params.id);
  if (!j || (q.user.role !== 'admin' && String(j.employerId) !== String(q.user._id)))
    throw err(404, 'Job not found');
  Object.assign(j, pick(q.body, [...JF, 'status']));
  await j.save();
  emit();
  s.json(j);
});
export default r;
