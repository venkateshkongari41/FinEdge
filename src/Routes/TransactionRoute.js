const express = require("express");
const {
  addTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getTransactionSummary,
} = require("../Controllers/TransactionController");
const { generalLimiter } = require("../Middleware/RateLimitMiddleware");
const router = express.Router();

router.post("/", generalLimiter, addTransaction);

router.get("/", generalLimiter, getTransactions);

router.get("/:id", generalLimiter, getTransactionById);

router.patch("/:id", generalLimiter, updateTransaction);

router.delete("/:id", generalLimiter, deleteTransaction);

router.get("/summary", generalLimiter, getTransactionSummary);

module.exports = router;
