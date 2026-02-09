const TransactionModel = require("../Models/TransactionModel");

async function addTransaction(req, res, next) {
  try {
    // Logic to add a transaction
    const { amount, category, date, description } = req.body;
    if (!amount || !category) {
      return res
        .status(400)
        .json({ message: "Amount and category are required" });
    }
    const transactionObject = new TransactionModel({
      userId: req.userId,
      amount,
      category,
      date,
      description,
    });
    const response = await transactionObject.save();
    res.status(201).json({
      message: "Transaction added successfully",
      transaction: response,
    });
  } catch (error) {
    res.status(500).json({ message: "Error adding transaction", error });
    next(error);
  }
}

async function getTransactions(req, res, next) {
  const userId = req.userId;
  try {
    // Logic to get transactions for the authenticated user
    const transactions = await TransactionModel.find({ userId: userId });
    res.status(200).json({ transactions });
  } catch (error) {
    res.status(500).json({ message: "Error fetching transactions", error });
    next(error);
  }
}

async function getTransactionById(req, res, next) {
  const userId = req.userId;
  const transactionId = req.params.id;
  try {
    // Logic to get a specific transaction by ID for the authenticated user
    const transaction = await TransactionModel.findOne({
      _id: transactionId,
      userId: userId,
    });
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    res.status(200).json({ transaction });
  } catch (error) {
    res.status(500).json({ message: "Error fetching transaction", error });
    next(error);
  }
}

async function updateTransaction(req, res, next) {
  const userId = req.userId;
  const transactionId = req.params.id;
  const { amount, category, date, description } = req.body;
  try {
    // Logic to update a specific transaction by ID for the authenticated user
    const transaction = await TransactionModel.findOneAndUpdate(
      { _id: transactionId, userId: userId },
      { amount, category, date, description },
      { new: true },
    );
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    res
      .status(200)
      .json({ message: "Transaction updated successfully", transaction });
  } catch (error) {
    res.status(500).json({ message: "Error updating transaction", error });
    next(error);
  }
}

async function deleteTransaction(req, res, next) {
  const userId = req.userId;
  const transactionId = req.params.id;
  try {
    // Logic to delete a specific transaction by ID for the authenticated user
    const transaction = await TransactionModel.findOneAndDelete({
      _id: transactionId,
      userId: userId,
    });
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }
    res.status(200).json({ message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting transaction", error });
    next(error);
  }
}

async function getTransactionSummary(req, res, next) {
  const userId = req.userId;
  try {
    // Logic to get a summary of transactions (e.g., total amount spent, categorized totals, etc.)
    const transactions = await TransactionModel.find({ userId: userId });
    const totalAmount = transactions.reduce(
      (sum, transaction) => sum + transaction.amount,
      0,
    );
    const categoryTotals = transactions.reduce((totals, transaction) => {
      totals[transaction.category] =
        (totals[transaction.category] || 0) + transaction.amount;
      return totals;
    }, {});
    res.status(200).json({ totalAmount, categoryTotals });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching transaction summary", error });
    next(error);
  }
}

module.exports = {
  addTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getTransactionSummary,
};
