// Creates the first administrator in YOUR database.  Usage: npm run admin -- "Full Name" email password
import 'dotenv/config';
import bcrypt from 'bcrypt';
import mongoose from 'mongoose';
import { User } from '../models/index.js';

const [name, email, password] = process.argv.slice(2);
if (!name || !email || !password || password.length < 8) {
  console.log('Usage: npm run admin -- "Full Name" email@lpu.in Password(8+ chars)');
  process.exit(1);
}
await mongoose.connect(process.env.MONGO_URI);
if (await User.exists({ email: email.toLowerCase() })) console.log('A user with that email already exists.');
else {
  await User.create({ name, email, role: 'admin', passwordHash: await bcrypt.hash(password, 10) });
  console.log('Admin created. You can now log in.');
}
process.exit(0);
