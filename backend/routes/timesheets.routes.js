import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
r.post('/timesheets', auth('student'), async (q, s) => {
  const { jobId, entries } = q.body,
    ws = monday(q.body.weekStart);
  if (isNaN(ws)) throw err(400, 'Pick a valid week');
  const j = await Job.findById(jobId);
  if (!j || !(await Application.exists({ studentId: q.user._id, jobId, status: 'selected' })))
    throw err(403, 'You are not assigned to this job');
  if (!Array.isArray(entries) || entries.length > 7) throw err(400, 'Enter daily hours');
  const we = new Date(ws);
  we.setUTCDate(we.getUTCDate() + 6);
  const days = entries.map((e) => ({ date: new Date(e.date), hours: Number(e.hours) || 0 }));
  if (days.some((d) => isNaN(d.date) || d.date < ws || d.date > we || d.hours < 0 || d.hours > 24))
    throw err(400, 'Entries must fall inside the week, 0 to 24 hours each');
  const total = sum(days, 'hours');
  if (total <= 0) throw err(400, 'Enter at least one working hour');
  if (total > j.weeklyHours) throw err(400, 'This job allows at most ' + j.weeklyHours + ' hours a week');
  const data = {
      dailyEntries: days,
      totalHours: total,
      weekEnd: we,
      status: 'pending',
      supervisorId: j.supervisorId,
      supervisorRemarks: undefined,
    },
    old = await Timesheet.findOne({ studentId: q.user._id, jobId, weekStart: ws });
  if (old && old.status !== 'rejected') throw err(409, 'A timesheet for this week already exists');
  const t = old
    ? Object.assign(old, data)
    : new Timesheet({ ...data, studentId: q.user._id, jobId, weekStart: ws });
  await t.save();
  await notify(j.supervisorId, 'Timesheet submitted', q.user.name + ' submitted ' + total + ' hours');
  emit(j.employerId);
  s.status(201).json(t);
});
r.get('/timesheets/mine', auth('student'), async (q, s) =>
  s.json(
    await Timesheet.find({ studentId: q.user._id }).populate('jobId', 'title hourlyRate').sort('-weekStart'),
  ),
);
r.get('/timesheets/review', auth('supervisor', 'employer'), async (q, s) => {
  const f =
    q.user.role === 'supervisor'
      ? { supervisorId: q.user._id }
      : { jobId: { $in: await Job.find({ employerId: q.user._id }).distinct('_id') } };
  s.json(
    await Timesheet.find(f)
      .populate('studentId', 'name universityId profileImage')
      .populate('jobId', 'title hourlyRate')
      .sort('-weekStart'),
  );
});
r.put('/timesheets/:id/review', auth('supervisor'), async (q, s) => {
  const t = await Timesheet.findById(q.params.id).populate('jobId');
  if (!t || String(t.supervisorId) !== String(q.user._id)) throw err(404, 'Timesheet not found');
  if (t.status !== 'pending') throw err(400, 'Already reviewed');
  const st = q.body.status,
    rm = str(q.body.remarks);
  if (!['approved', 'rejected'].includes(st)) throw err(400, 'Invalid decision');
  if (st === 'rejected' && !rm) throw err(400, 'Add a reason when rejecting');
  Object.assign(t, {
    status: st,
    supervisorRemarks: rm,
    approvedAt: st === 'approved' ? new Date() : undefined,
    rate: st === 'approved' ? t.jobId.hourlyRate : undefined,
  });
  await t.save();
  await notify(
    t.studentId,
    'Timesheet ' + st,
    'Week of ' + t.weekStart.toISOString().slice(0, 10) + (rm ? ': ' + rm : ''),
  );
  emit(t.jobId.employerId);
  s.json(t);
});
r.get('/earnings', auth('student'), async (q, s) => {
  const ts = await Timesheet.find({ studentId: q.user._id, status: 'approved' })
      .populate('jobId', 'title')
      .sort('-weekStart'),
    months = {};
  ts.forEach((t) => {
    const k = t.weekStart.toISOString().slice(0, 7);
    months[k] = (months[k] || 0) + t.totalHours * t.rate;
  });
  s.json({
    totalHours: sum(ts, 'totalHours'),
    totalEarnings: earn(ts),
    weeks: ts,
    months: Object.entries(months).map(([month, amount]) => ({ month, amount })),
  });
});
export default r;
