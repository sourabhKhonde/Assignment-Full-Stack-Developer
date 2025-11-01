const Transaction = require('../models/Transaction');
const { NotFoundError, DatabaseError, BadRequestError } = require('../errors');
const QueryBuilder = require('../utils/QueryBuilder');

class TransactionService {
  async getAllTransactions(filters = {}) {
    try {
      const queryBuilder = new QueryBuilder(Transaction);
      queryBuilder.filter(filters).sort('date', -1);
      return await queryBuilder.execute();
    } catch (error) {
      throw new DatabaseError(`Failed to fetch transactions: ${error.message}`);
    }
  }

  async getTransactionById(id) {
    try {
      const transaction = await Transaction.findById(id);
      if (!transaction) {
        throw new NotFoundError('Transaction not found');
      }
      return transaction;
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      if (error.name === 'CastError') {
        throw new BadRequestError('Invalid transaction ID');
      }
      throw new DatabaseError(`Failed to fetch transaction: ${error.message}`);
    }
  }

  async createTransaction(transactionData) {
    try {
      const transaction = new Transaction({
        ...transactionData,
        date: transactionData.date ? new Date(transactionData.date) : new Date(),
      });
      return await transaction.save();
    } catch (error) {
      if (error.name === 'ValidationError') {
        throw new BadRequestError(`Validation failed: ${error.message}`);
      }
      throw new DatabaseError(`Failed to create transaction: ${error.message}`);
    }
  }

  async updateTransaction(id, updateData) {
    try {
      if (updateData.date) {
        updateData.date = new Date(updateData.date);
      }

      const transaction = await Transaction.findByIdAndUpdate(
        id,
        updateData,
        {
          new: true,
          runValidators: true,
        }
      );

      if (!transaction) {
        throw new NotFoundError('Transaction not found');
      }

      return transaction;
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      if (error.name === 'CastError') {
        throw new BadRequestError('Invalid transaction ID');
      }
      if (error.name === 'ValidationError') {
        throw new BadRequestError(`Validation failed: ${error.message}`);
      }
      throw new DatabaseError(`Failed to update transaction: ${error.message}`);
    }
  }

  async deleteTransaction(id) {
    try {
      const transaction = await Transaction.findByIdAndDelete(id);
      if (!transaction) {
        throw new NotFoundError('Transaction not found');
      }
      return transaction;
    } catch (error) {
      if (error instanceof NotFoundError) {
        throw error;
      }
      if (error.name === 'CastError') {
        throw new BadRequestError('Invalid transaction ID');
      }
      throw new DatabaseError(`Failed to delete transaction: ${error.message}`);
    }
  }

  async getSummary(filters = {}) {
    try {
      const queryBuilder = new QueryBuilder(Transaction);
      queryBuilder.filter(filters);
      const transactions = await queryBuilder.execute();

      const totalIncome = transactions
        .filter((t) => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);

      const totalExpense = transactions
        .filter((t) => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      const categoryBreakdown = {};
      transactions.forEach((t) => {
        if (!categoryBreakdown[t.category]) {
          categoryBreakdown[t.category] = { income: 0, expense: 0 };
        }
        categoryBreakdown[t.category][t.type] += t.amount;
      });

      return {
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense,
        categoryBreakdown,
      };
    } catch (error) {
      throw new DatabaseError(`Failed to fetch summary: ${error.message}`);
    }
  }
}

module.exports = new TransactionService();

