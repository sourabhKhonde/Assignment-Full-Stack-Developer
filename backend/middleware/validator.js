const { validationResult } = require('express-validator');
const { ValidationError } = require('../errors');

const validate = (validations) => {
  return async (req, res, next) => {
    await Promise.all(validations.map(validation => validation.run(req)));

    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }

    const errorMessages = errors.array().map(err => ({
      field: err.param || err.path,
      message: err.msg || err.message,
      value: err.value,
    }));

    next(new ValidationError('Validation failed', errorMessages));
  };
};

module.exports = validate;

