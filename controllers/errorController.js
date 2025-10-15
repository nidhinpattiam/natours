const AppError = require('../utils/appError');

// 1) CastError handling function
const handleCastErrorDB = err => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, 400);
};

// 2) 11000 mongoose error handling function
const handleMongooseError = err => {
  const value = err.errmsg.match(/(["'])(.*?)\1/)[0];
  const message = `Duplicate key : ${value}, Please replace it`;
  return new AppError(message, 409);
};

// 3) To handle validation error
const handleValidationError = err => {
  const errors = Object.values(err.errors).map(el => el.message);
  const message = `Invalid input data. ${errors.join('. ')}`;
  return new AppError(message, 400);
};

// 4) To handle JWT error
const handleJWTError = () => {
  const message = 'Invalid Token: Please login again';
  return new AppError(message, 401);
};

// 5) To handle expired token

const handleExpiredToken = () => {
  const message = 'Session timout ! Login again';
  return new AppError(message, 401);
};

// Development error function
const sendErrorDev = (err, req, res) => {
  // ERROR FROM API
  if (req.originalUrl.startsWith('/api')) {
    res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack,
    });
  } else {
    // for Rendered website
    res.status(err.statusCode).render('error', {
      title: 'Something went wrong',
      msg: err.message,
    });
  }
};

// PRODUCTION error function
const sendErrorProd = (err, req, res) => {
  // 1) API
  if (req.originalUrl.startsWith('/api')) {
    // operatonal, trusted error: send message to client
    if (err.isOperational) {
      res.status(err.statusCode).json({
        status: err.status,
        message: err.message,
      });
      // programming, unknown error: don't leak error details
    } else {
      // 1) Log error
      console.error('ERROR 💥', err);
      // 2) send generic message
      res.status(500).json({
        status: 'error',
        message: 'Something went wrong',
      });
    }
  } else {
    // 2) RENDERD WEBSITE
    if (err.isOperational) {
      res.status(err.statusCode).render('error', {
        title: 'Something went wrong',
        msg: err.message,
      });
      // programming, unknown error: don't leak error details
    } else {
      // 1) Log error
      console.error('ERROR 💥', err);
      // 2) send generic message
      res.status(err.statusCode).render('error', {
        title: 'Something went wrong',
        msg: 'Please try again later',
      });
    }
  }
};

module.exports = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  if (process.env.NODE_ENV === 'development') {
    sendErrorDev(err, req, res);
  } else if (process.env.NODE_ENV === 'production') {
    let error = err;

    if (error.name === 'CastError') error = handleCastErrorDB(error);
    if (error.code === 11000) error = handleMongooseError(error);
    if (error.name === 'ValidationError') error = handleValidationError(error);
    if (error.name === 'JsonWebTokenError') error = handleJWTError();
    if (error.name === 'TokenExpiredError') error = handleExpiredToken();

    sendErrorProd(error, req, res);
  }
};
