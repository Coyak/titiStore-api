// Centralized error handler for consistent JSON responses
// Use next(error) in controllers to delegate here.
module.exports = (err, req, res, _next) => {
  console.error(err);
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  // In development, include the error stack to help debugging
  if (process.env.NODE_ENV !== 'production') {
    return res.status(status).json({ message, stack: err.stack });
  }

  res.status(status).json({ message });
};
