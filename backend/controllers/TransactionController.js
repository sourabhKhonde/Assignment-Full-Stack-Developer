const TransactionService = require('../services/TransactionService');
const ApiResponse = require('../utils/ApiResponse');
const asyncHandler = require('../utils/AsyncHandler');

class TransactionController {
  getAllTransactions = asyncHandler(async (req, res) => {
    const filters = {
      type: req.query.type,
      category: req.query.category,
      startDate: req.query.startDate,
      endDate: req.query.endDate,
    };

    const transactions = await TransactionService.getAllTransactions(filters);
    const response = ApiResponse.success(transactions, 'Transactions fetched successfully');
    res.status(response.statusCode).json(response);
  });

  getTransactionById = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const transaction = await TransactionService.getTransactionById(id);
    const response = ApiResponse.success(transaction, 'Transaction fetched successfully');
    res.status(response.statusCode).json(response);
  });

  createTransaction = asyncHandler(async (req, res) => {
    const transaction = await TransactionService.createTransaction(req.body);
    const response = ApiResponse.created(transaction, 'Transaction created successfully');
    res.status(response.statusCode).json(response);
  });

  updateTransaction = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const transaction = await TransactionService.updateTransaction(id, req.body);
    const response = ApiResponse.success(transaction, 'Transaction updated successfully');
    res.status(response.statusCode).json(response);
  });

  deleteTransaction = asyncHandler(async (req, res) => {
    const { id } = req.params;
    await TransactionService.deleteTransaction(id);
    const response = ApiResponse.success(null, 'Transaction deleted successfully');
    res.status(response.statusCode).json(response);
  });

  getSummary = asyncHandler(async (req, res) => {
    const filters = {
      startDate: req.query.startDate,
      endDate: req.query.endDate,
    };

    const summary = await TransactionService.getSummary(filters);
    const response = ApiResponse.success(summary, 'Summary fetched successfully');
    res.status(response.statusCode).json(response);
  });
}

module.exports = new TransactionController();

