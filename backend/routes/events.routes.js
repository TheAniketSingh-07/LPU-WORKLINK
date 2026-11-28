import { Router } from 'express';
import jwt from 'jsonwebtoken';
import { auth } from '../middleware/auth.js';
import { addClient } from '../utils/realtime.js';
import { err } from '../utils/helpers.js';
const r = Router();

// Step 1: a logged-in client asks for a 30-second, single-purpose ticket (EventSource cannot send headers)
r.post('/events/ticket', auth(), (req, res) => {
  res.json({
    ticket: jwt.sign({ id: req.user._id, purpose: 'sse' }, process.env.JWT_SECRET, { expiresIn: '30s' }),
  });
});

// Step 2: the client opens the live stream with that ticket
r.get('/events', (req, res, next) => {
  let id;
  try {
    const p = jwt.verify(String(req.query.ticket || ''), process.env.JWT_SECRET);
    if (p.purpose !== 'sse') throw new Error();
    id = p.id;
  } catch {
    return next(err(401, 'Invalid live-update ticket'));
  }
  res.set({
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache, no-transform',
    Connection: 'keep-alive',
    'X-Accel-Buffering': 'no',
  });
  res.flushHeaders();
  res.write('retry: 3000\n\n: connected\n\n');
  addClient(id, res);
});
export default r;
