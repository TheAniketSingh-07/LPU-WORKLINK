import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';
import { err } from '../utils/helpers.js';

// auth() = any logged-in user, auth('admin','employer') = only those roles
export const auth =
  (...roles) =>
  async (req, res, next) => {
    let user;
    try {
      const payload = jwt.verify((req.headers.authorization || '').slice(7), process.env.JWT_SECRET);
      if (payload.purpose) throw new Error('wrong token type');
      user = await User.findById(payload.id).populate('department', 'name');
    } catch {}
    if (!user || user.accountStatus === 'suspended') return next(err(401, 'Please log in'));
    if (roles.length && !roles.includes(user.role)) return next(err(403, 'You do not have access to this'));
    req.user = user;
    next();
  };
