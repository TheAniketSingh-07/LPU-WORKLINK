import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';

for (const key of ['MONGO_URI', 'JWT_SECRET']) {
  if (!process.env[key]) {
    console.error(`Missing ${key}. Copy .env.example to .env and fill it in.`);
    process.exit(1);
  }
}
try {
  await connectDB();
} catch (e) {
  console.error('Could not connect to MongoDB:', e.message);
  process.exit(1);
}
const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`LPU WorkLink API running on port ${port}`));
