const { body, query } = require('express-validator');

const transactionRules = {
  create: [
    body('type')
      .notEmpty()
      .withMessage('Type is required')
      .isIn(['income', 'expense'])
      .withMessage('Type must be either income or expense'),
    body('amount')
      .notEmpty()
      .withMessage('Amount is required')
      .isFloat({ min: 0 })
      .withMessage('Amount must be a positive number'),
    body('description')
      .trim()
      .notEmpty()
      .withMessage('Description is required')
      .isLength({ min: 1, max: 500 })
      .withMessage('Description must be between 1 and 500 characters'),
    body('category')
      .trim()
      .notEmpty()
      .withMessage('Category is required')
      .isLength({ min: 1, max: 100 })
      .withMessage('Category must be between 1 and 100 characters'),
    body('date')
      .optional()
      .isISO8601()
      .withMessage('Date must be a valid ISO 8601 date'),
  ],

  update: [
    body('type')
      .optional()
      .isIn(['income', 'expense'])
      .withMessage('Type must be either income or expense'),
    body('amount')
      .optional()
      .isFloat({ min: 0 })
      .withMessage('Amount must be a positive number'),
    body('description')
      .optional()
      .trim()
      .isLength({ min: 1, max: 500 })
      .withMessage('Description must be between 1 and 500 characters'),
    body('category')
      .optional()
      .trim()
      .isLength({ min: 1, max: 100 })
      .withMessage('Category must be between 1 and 100 characters'),
    body('date')
      .optional()
      .isISO8601()
      .withMessage('Date must be a valid ISO 8601 date'),
  ],

  query: [
    query('type')
      .optional()
      .isIn(['income', 'expense'])
      .withMessage('Type must be either income or expense'),
    query('category')
      .optional()
      .trim(),
    query('startDate')
      .optional()
      .isISO8601()
      .withMessage('Start date must be a valid ISO 8601 date'),
    query('endDate')
      .optional()
      .isISO8601()
      .withMessage('End date must be a valid ISO 8601 date'),
  ],
};

module.exports = transactionRules;

