// Demo data for local testing only. Run: npm run seed
import 'dotenv/config';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { User, Department, Job } from '../models/index.js';
await mongoose.connect(process.env.MONGO_URI);
if ((await User.countDocuments()) && !process.argv.includes('--force')) {
  console.log('Database already has data. To wipe and reseed run: npm run seed -- --force');
  process.exit(0);
}
await Promise.all([User, Department, Job].map((m) => m.deleteMany({})));
const cse = await Department.create({
  name: 'CSE',
  description: 'Computer Science & Engineering',
  contactEmail: 'cse@lpu.in',
});
await Department.create([{ name: 'Library' }, { name: 'Student Welfare' }, { name: 'Media Cell' }]);
const h = await bcrypt.hash('Password@123', 10),
  mk = (name, email, role, x = {}) => User.create({ name, email, role, passwordHash: h, ...x });
await mk('Admin', 'admin@lpu.in', 'admin');
const sup = await mk('Dr. S. Mehta', 'supervisor@lpu.in', 'supervisor', { department: cse._id }),
  emp = await mk('CSE Department', 'employer@lpu.in', 'employer', { department: cse._id });
await mk('Aniket Singh', 'student@lpu.in', 'student', {
  universityId: '12405678',
  department: cse._id,
  course: 'B.Tech (CSE)',
  semester: '4th',
});
await Job.create({
  title: 'Lab Assistant',
  description: 'Assist in lab setup and maintenance.',
  department: cse._id,
  category: 'Technical',
  hourlyRate: 100,
  weeklyHours: 10,
  vacancies: 3,
  eligibility: 'Minimum CGPA 6.0',
  employerId: emp._id,
  supervisorId: sup._id,
});
console.log(
  'Seeded. Logins (password Password@123): admin@lpu.in, employer@lpu.in, supervisor@lpu.in, student@lpu.in',
);
process.exit(0);
