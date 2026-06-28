// Centralized error handler
module.exports = function errorHandler(err, req, res, next) {
  // eslint-disable-line no-unused-vars
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Server Error';

  if (process.env.NODE_ENV === 'production') {
    return res.status(statusCode).json({ message });
  }

  return res.status(statusCode).json({
    message,
    stack: err.stack,
  });
};

