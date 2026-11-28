import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
r.get('/departments', async (q, s) => s.json(await Department.find({ status: 'active' }).sort('name')));
r.post('/departments', auth('admin'), async (q, s) => {
  const d = await Department.create(pick(q.body, ['name', 'description', 'contactEmail']));
  emit();
  s.status(201).json(d);
});
r.put('/departments/:id', auth('admin'), async (q, s) => {
  const d = await Department.findByIdAndUpdate(
    q.params.id,
    pick(q.body, ['name', 'description', 'contactEmail', 'status']),
    { new: true, runValidators: true },
  );
  emit();
  s.json(d);
});
r.get('/admin/departments', auth('admin'), async (q, s) => s.json(await Department.find().sort('name')));
export default r;
