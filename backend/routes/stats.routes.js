import { Router } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User, Department, Job, Application, Timesheet, Notification } from '../models/index.js';
import { auth } from '../middleware/auth.js';
import { err, sign, pub, pick, str, notify, sum, earn, monday } from '../utils/helpers.js';
import { emit } from '../utils/realtime.js';
const r = Router();
r.get('/stats', auth(), async (q, s) => {
  const u = q.user,
    id = u._id;
  let x;
  if (u.role === 'student') {
    const ts = await Timesheet.find({ studentId: id, status: 'approved' });
    x = [
      ['Applied Jobs', await Application.countDocuments({ studentId: id })],
      ['Selected', await Application.countDocuments({ studentId: id, status: 'selected' })],
      ['Hours Worked', sum(ts, 'totalHours')],
      ['Total Earnings', '₹' + earn(ts).toLocaleString('en-IN')],
    ];
  } else if (u.role === 'employer') {
    const ids = await Job.find({ employerId: id }).distinct('_id'),
      ts = await Timesheet.find({ jobId: { $in: ids }, status: 'approved' });
    x = [
      ['Active Jobs', await Job.countDocuments({ employerId: id, status: 'open' })],
      ['Total Applications', await Application.countDocuments({ jobId: { $in: ids } })],
      [
        'Working students',
        (await Application.distinct('studentId', { jobId: { $in: ids }, status: 'selected' })).length,
      ],
      ['Total Payout', '₹' + earn(ts).toLocaleString('en-IN')],
    ];
  } else if (u.role === 'supervisor') {
    x = [
      ['Pending timesheets', await Timesheet.countDocuments({ supervisorId: id, status: 'pending' })],
      ['Approved timesheets', await Timesheet.countDocuments({ supervisorId: id, status: 'approved' })],
      ['Assigned students', (await Timesheet.distinct('studentId', { supervisorId: id })).length],
    ];
  } else {
    const ts = await Timesheet.find({ status: 'approved' });
    x = [
      ['Total Students', await User.countDocuments({ role: 'student' })],
      ['Departments', await Department.countDocuments()],
      ['Active Jobs', await Job.countDocuments({ status: 'open' })],
      ['Total Payout', '₹' + earn(ts).toLocaleString('en-IN')],
      [
        'Employers awaiting approval',
        await User.countDocuments({ role: 'employer', accountStatus: 'pending' }),
      ],
      ['Applications', await Application.countDocuments()],
    ];
  }
  s.json(x.map(([label, value]) => ({ label, value })));
});
r.get('/admin/reports', auth('admin'), async (q, s) => {
  const g = async (M, k) =>
    Object.fromEntries(
      (await M.aggregate([{ $group: { _id: '$' + k, n: { $sum: 1 } } }])).map((x) => [x._id, x.n]),
    );
  s.json({
    applications: await g(Application, 'status'),
    timesheets: await g(Timesheet, 'status'),
    users: await g(User, 'role'),
    jobs: await g(Job, 'status'),
  });
});

// Public numbers for the home page (no login needed)
r.get('/public/stats', async (req, res) => {
  const [openJobs, departments, students] = await Promise.all([
    Job.countDocuments({ status: 'open' }),
    Department.countDocuments({ status: 'active' }),
    User.countDocuments({ role: 'student' }),
  ]);
  res.json({ openJobs, departments, students });
});
export default r;
