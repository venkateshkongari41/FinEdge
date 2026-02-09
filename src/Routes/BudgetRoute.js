const express = require("express");
const {
  addBudget,
  getBudgets,
  addSavingTarget,
  getSavingTargets,
} = require("../Controllers/BudgetController");
const { generalLimiter } = require("../Middleware/RateLimitMiddleware");
const router = express.Router();

router.post("/", generalLimiter, addBudget);

router.get("/", generalLimiter, getBudgets);

router.post("/savings", generalLimiter, addSavingTarget);

router.get("/savings", generalLimiter, getSavingTargets);

module.exports = router;
