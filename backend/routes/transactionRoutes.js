const express = require('express');
const TransactionController = require('../controllers/TransactionController');
const transactionValidator = require('../validators/transactionValidator');
const validate = require('../middleware/validator');

const router = express.Router();

router.get(
  '/',
  validate(transactionValidator.query),
  TransactionController.getAllTransactions
);

router.get(
  '/summary',
  validate(transactionValidator.query),
  TransactionController.getSummary
);

router.get('/:id', TransactionController.getTransactionById);

router.post(
  '/',
  validate(transactionValidator.create),
  TransactionController.createTransaction
);

router.put(
  '/:id',
  validate(transactionValidator.update),
  TransactionController.updateTransaction
);

router.delete('/:id', TransactionController.deleteTransaction);

module.exports = router;

