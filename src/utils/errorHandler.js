const { StatusCodes } = require('http-status-codes');
const AppError = require('./AppError');

const extractValidationMessages = (error) => {
      if (error.errors && Array.isArray(error.errors)) {
            return error.errors.map(err => err.message || err.toString());
      }
      return [error.message || 'Validation failed'];
};

const buildAppError = (error, context = {}) => {
      // If it's already an AppError, return as-is
      if (error instanceof AppError) {
            return error;
      }

      const { serviceName = 'AuthService', controllerName = 'unknown' } = context;

      // Log error with context
      console.error(`[ERROR] ${serviceName}.${controllerName}`);
      console.error(`Message: ${error.message}`);
      if (error.stack) {
            console.error(`Stack: ${error.stack}`);
      }

      // Handle Sequelize Validation Error
      if (error.name === 'SequelizeValidationError') {
            const explanation = [];
            if (error.errors && Array.isArray(error.errors)) {
                  error.errors.forEach(err => {
                        explanation.push(err.message || err.toString());
                  });
            }
            return new AppError(
                  'ValidationError',
                  'Validation failed',
                  explanation,
                  StatusCodes.BAD_REQUEST
            );
      }

      // Handle Sequelize Unique Constraint Error
      if (error.name === 'SequelizeUniqueConstraintError') {
            const messages = extractValidationMessages(error);
            return new AppError(
                  'UniqueConstraintError',
                  'Duplicate entry',
                  messages,
                  StatusCodes.CONFLICT
            );
      }

      // Handle Sequelize Foreign Key Constraint Error
      if (error.name === 'SequelizeForeignKeyConstraintError') {
            return new AppError(
                  'ForeignKeyError',
                  'Invalid reference',
                  [error.message || 'Foreign key constraint violation'],
                  StatusCodes.BAD_REQUEST
            );
      }

      // Handle Sequelize Database Error
      if (error.name === 'SequelizeDatabaseError') {
            return new AppError(
                  'DatabaseError',
                  'Database operation failed',
                  [error.message || 'Database error occurred'],
                  StatusCodes.INTERNAL_SERVER_ERROR
            );
      }

      // Handle Axios errors (API calls)
      if (error.response) {
            const statusCode = error.response.status || StatusCodes.INTERNAL_SERVER_ERROR;
            const message = error.response.data?.message || error.message || 'External service error';
            return new AppError(
                  'ExternalServiceError',
                  message,
                  [error.response.data?.error || error.message],
                  statusCode
            );
      }

      // Generic error fallback
      return new AppError(
            'InternalError',
            error.message || 'An unexpected error occurred',
            [error.message || 'Unknown error'],
            StatusCodes.INTERNAL_SERVER_ERROR
      );
};

module.exports = {
      buildAppError,
      extractValidationMessages
};
