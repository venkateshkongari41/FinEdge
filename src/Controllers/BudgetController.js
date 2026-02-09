const budgetModel = require("../Models/BudgetModel");

async function addBudget(req, res, next) {
  try {
    const { amount, category, month } = req.body;
    if (!amount || !category || !month) {
      return res
        .status(400)
        .json({ message: "Amount, category, and month are required" });
    }
    const budgetObject = new budgetModel({
      userId: req.userId,
      amount,
      category,
      month,
    });
    const response = await budgetObject.save();
    res
      .status(201)
      .json({ message: "Budget added successfully", budget: response });
  } catch (error) {
    res.status(500).json({ message: "Error adding budget", error });
    next(error);
  }
}

async function getBudgets(req, res, next) {
  const userId = req.userId;
  try {
    const budgets = await budgetModel.find({ userId: userId });
    res.status(200).json({ budgets });
  } catch (error) {
    res.status(500).json({ message: "Error fetching budgets", error });
    next(error);
  }
}

async function addSavingTarget(req, res, next) {
  try {
    const { amount, goal, month } = req.body;
    if (!amount || !goal || !month) {
      return res
        .status(400)
        .json({ message: "Amount, goal, and month are required" });
    }
    const savingTargetObject = new budgetModel({
      userId: req.userId,
      amount,
      goal,
      month,
    });
    const response = await savingTargetObject.save();
    res
      .status(201)
      .json({
        message: "Saving target added successfully",
        savingTarget: response,
      });
  } catch (error) {
    res.status(500).json({ message: "Error adding saving target", error });
    next(error);
  }
}

async function getSavingTargets(req, res, next) {
  const userId = req.userId;
  try {
    const savingTargets = await budgetModel.find({
      userId: userId,
      goal: { $exists: true },
    });
    res.status(200).json({ savingTargets });
  } catch (error) {
    res.status(500).json({ message: "Error fetching saving targets", error });
    next(error);
  }
}

module.exports = {
  addBudget,
  getBudgets,
  addSavingTarget,
  getSavingTargets,
};
