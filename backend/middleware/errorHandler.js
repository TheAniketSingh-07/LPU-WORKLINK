export const notFound = (req, res) => res.status(404).json({ message: 'Route not found' });

export const errorHandler = (e, req, res, next) => {
  const status =
    e.status || (e.code === 11000 ? 409 : ['ValidationError', 'CastError'].includes(e.name) ? 400 : 500);
  if (status === 500) console.error(e);
  res.status(status).json({
    message:
      e.code === 11000
        ? 'That record already exists'
        : status === 500
          ? 'Something went wrong on the server'
          : e.message,
  });
};
