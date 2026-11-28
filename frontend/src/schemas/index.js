// Zod schemas: the single source of truth for form validation (used with React Hook Form)
import { z } from 'zod';

const email = z.string().trim().min(1, 'Email is required').email('Enter a valid email address');
const password = z.string().min(8, 'Use at least 8 characters').regex(/[A-Za-z]/, 'Include a letter').regex(/\d/, 'Include a number');
const optionalEmail = z.union([z.literal(''), z.string().trim().email('Enter a valid email address')]);

export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your email or University ID'),
  password: z.string().min(1, 'Password is required'),
  remember: z.boolean().optional(),
});

export const registerSchema = z
  .object({
    role: z.enum(['student', 'employer']),
    name: z.string().trim().min(2, 'Enter your full name'),
    universityId: z.string().trim().optional(),
    email,
    department: z.string().optional(),
    course: z.string().trim().optional(),
    semester: z.string().trim().optional(),
    password,
    confirm: z.string(),
  })
  .superRefine((v, ctx) => {
    if (v.role === 'student' && !/^\d{6,10}$/.test(v.universityId || ''))
      ctx.addIssue({ code: 'custom', path: ['universityId'], message: 'Enter your University ID (6 to 10 digits)' });
    if (v.password !== v.confirm) ctx.addIssue({ code: 'custom', path: ['confirm'], message: 'Passwords do not match' });
  });

export const jobSchema = z.object({
  title: z.string().trim().min(3, 'Enter a job title'),
  description: z.string().trim().min(10, 'Describe the job (at least 10 characters)'),
  department: z.string().min(1, 'Select a department'),
  category: z.enum(['Technical', 'Event', 'Administrative', 'Research', 'Other']),
  supervisorId: z.string().min(1, 'Select a supervisor'),
  hourlyRate: z.coerce.number({ message: 'Enter the hourly pay' }).min(0, 'Cannot be negative'),
  weeklyHours: z.coerce.number({ message: 'Enter weekly hours' }).int('Whole hours only').min(1, 'At least 1 hour').max(40, 'At most 40 hours'),
  vacancies: z.coerce.number({ message: 'Enter vacancies' }).int('Whole number').min(1, 'At least 1'),
  eligibility: z.string().trim().optional(),
  location: z.string().trim().optional(),
  applicationDeadline: z.string().optional(),
});

export const timesheetSchema = z.object({
  jobId: z.string().min(1, 'Select a job'),
  week: z.string().min(1, 'Pick any date in the week'),
  hours: z.array(z.coerce.number({ message: 'Numbers only' }).min(0, 'Min 0').max(24, 'Max 24')).length(7),
});

export const profileSchema = z.object({
  name: z.string().trim().min(2, 'Enter your full name'),
  course: z.string().trim().optional(),
  semester: z.string().trim().optional(),
});
export const passwordSchema = z
  .object({ current: z.string().min(1, 'Enter your current password'), next: password, confirm: z.string() })
  .refine((v) => v.next === v.confirm, { path: ['confirm'], message: 'Passwords do not match' });

export const supervisorSchema = z.object({ name: z.string().trim().min(2, 'Enter a name'), email, password });
export const departmentSchema = z.object({ name: z.string().trim().min(2, 'Enter a department name'), contactEmail: optionalEmail, description: z.string().optional() });
export const rejectSchema = z.object({ remarks: z.string().trim().min(3, 'Please give a reason') });
export const resetSchema = z.object({ password });
