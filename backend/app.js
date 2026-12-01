import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import routes from './routes/index.js';
import { sanitize } from './middleware/sanitize.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

const app = express();
// Behind Render's proxy: use the real visitor IP for rate limiting instead of the proxy's IP
app.set('trust proxy', 1);
app.use(helmet());
// Allow the URL(s) in CLIENT_URL plus any localhost port, so Vite moving to 5174/5175 never breaks login
const allowed = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map(url => url.trim().replace(/\/$/, ''));

const localDev = /^http:\/\/(localhost|127.0.0.1):\d+$/;

app.use(cors({
  origin: (origin, callback) => {
    if (
      !origin ||
      allowed.includes(origin.replace(/\/$/, '')) ||
      localDev.test(origin)
    ) {
      return callback(null, true);
    }

    console.log('Blocked by CORS:', origin);
    return callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));


app.use(express.json({ limit: '400kb' }));
app.use(sanitize);
// health check for the hosting platform (not rate limited)
app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 1500 }));
app.use('/api/auth/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }));
app.use('/api', ...routes);
app.use(notFound);
app.use(errorHandler);
export default app;
