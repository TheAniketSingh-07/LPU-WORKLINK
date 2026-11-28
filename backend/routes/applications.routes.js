import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
r.post('/applications', auth('student'), async (q, s) => {
  const j = await Job.findById(q.body.jobId);
  if (!j || j.status !== 'open' || (j.applicationDeadline && j.applicationDeadline < new Date()))
    throw err(400, 'This job is closed');
  if (await Application.exists({ studentId: q.user._id, jobId: j._id }))
    throw err(409, 'You have already applied for this job');
  const a = await Application.create({ studentId: q.user._id, jobId: j._id });
  await notify(j.employerId, 'New application', q.user.name + ' applied for ' + j.title);
  s.status(201).json(a);
});
r.get('/applications/mine', auth('student'), async (q, s) =>
  s.json(
    await Application.find({ studentId: q.user._id })
      .populate({ path: 'jobId', populate: { path: 'department', select: 'name' } })
      .sort('-appliedAt'),
  ),
);
r.get('/applications/received', auth('employer'), async (q, s) => {
  const ids = await Job.find({ employerId: q.user._id }).distinct('_id');
  s.json(
    await Application.find({ jobId: { $in: ids } })
      .populate('studentId', 'name universityId email course semester profileImage')
      .populate('jobId', 'title')
      .sort('-appliedAt'),
  );
});
r.put('/applications/:id', auth('employer'), async (q, s) => {
  const a = await Application.findById(q.params.id).populate('jobId');
  if (!a || String(a.jobId.employerId) !== String(q.user._id)) throw err(404, 'Application not found');
  const st = q.body.status;
  if (!['under_review', 'shortlisted', 'selected', 'rejected'].includes(st)) throw err(400, 'Invalid status');
  if (
    st === 'selected' &&
    a.status !== 'selected' &&
    (await Application.countDocuments({ jobId: a.jobId._id, status: 'selected' })) >= a.jobId.vacancies
  )
    throw err(400, 'All vacancies are filled');
  a.status = st;
  a.employerRemarks = str(q.body.remarks) || a.employerRemarks;
  await a.save();
  await notify(
    a.studentId,
    'Application update',
    'Your application for ' + a.jobId.title + ' is now ' + st.replace('_', ' ') + '.',
  );
  emit(a.jobId.employerId);
  s.json(a);
});
r.delete('/applications/:id', auth('student'), async (q, s) => {
  const a = await Application.findOneAndDelete({
    _id: q.params.id,
    studentId: q.user._id,
    status: { $in: ['applied', 'under_review'] },
  });
  if (!a) throw err(400, 'This application can no longer be withdrawn');
  const jb = await Job.findById(a.jobId);
  emit(jb?.employerId);
  s.json({ ok: true });
});
r.get('/workers', auth('supervisor', 'employer'), async (q, s) => {
  const ids = await Job.find(
    q.user.role === 'supervisor' ? { supervisorId: q.user._id } : { employerId: q.user._id },
  ).distinct('_id');
  s.json(
    await Application.find({ jobId: { $in: ids }, status: 'selected' })
      .populate('studentId', 'name universityId email course semester profileImage')
      .populate('jobId', 'title hourlyRate weeklyHours')
      .sort('-updatedAt'),
  );
});
export default r;
