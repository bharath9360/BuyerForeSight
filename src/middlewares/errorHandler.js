const AppError = require('../utils/AppError');

module.exports = (err, req, res, next) => {
  console.error(err);

  if (err instanceof AppError) {
    return res.status(err.status).json({
      status: 'error',
      message: err.message,
    });
  }

  // Handle default Sequelize errors
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      status: 'error',
      message: 'Validation Error',
      errors: err.errors.map((e) => e.message),
    });
  }

  res.status(500).json({
    status: 'error',
    message: 'Internal Server Error',
  });
};
