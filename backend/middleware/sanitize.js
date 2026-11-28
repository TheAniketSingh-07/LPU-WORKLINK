// Removes Mongo operator keys ($gt, $ne ...) from request bodies to block NoSQL injection
const clean = (o) => {
  if (o && typeof o === 'object')
    for (const k of Object.keys(o)) k.startsWith('$') || k.includes('.') ? delete o[k] : clean(o[k]);
};
export const sanitize = (req, res, next) => {
  clean(req.body);
  next();
};
