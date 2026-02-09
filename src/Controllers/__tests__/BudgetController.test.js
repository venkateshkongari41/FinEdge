const {
  addBudget,
  getBudgets,
  addSavingTarget,
  getSavingTargets,
} = require("../BudgetController");
const budgetModel = require("../../Models/BudgetModel");

jest.mock("../../Models/BudgetModel");

describe("BudgetController", () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      body: {},
      params: {},
      userId: "user123",
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe("addBudget", () => {
    it("should return 400 if amount, category, or month is missing", async () => {
      req.body = { amount: 1000 };

      await addBudget(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: "Amount, category, and month are required",
      });
    });

    it("should add a budget successfully", async () => {
      const mockBudget = {
        _id: "budget123",
        userId: "user123",
        amount: 1000,
        category: "Food",
        month: "January",
      };

      req.body = {
        amount: 1000,
        category: "Food",
        month: "January",
      };

      budgetModel.mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockBudget),
      }));

      await addBudget(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Budget added successfully",
          budget: mockBudget,
        }),
      );
    });

    it("should return 500 if save fails", async () => {
      req.body = {
        amount: 1000,
        category: "Food",
        month: "January",
      };

      budgetModel.mockImplementation(() => ({
        save: jest.fn().mockRejectedValue(new Error("Database error")),
      }));

      await addBudget(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error adding budget",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });

  describe("getBudgets", () => {
    it("should return all budgets for the user", async () => {
      const mockBudgets = [
        { _id: "budget1", userId: "user123", amount: 1000, category: "Food" },
        {
          _id: "budget2",
          userId: "user123",
          amount: 500,
          category: "Transport",
        },
      ];

      budgetModel.find = jest.fn().mockResolvedValue(mockBudgets);

      await getBudgets(req, res, next);

      expect(budgetModel.find).toHaveBeenCalledWith({ userId: "user123" });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ budgets: mockBudgets });
    });

    it("should return 500 if fetch fails", async () => {
      budgetModel.find = jest
        .fn()
        .mockRejectedValue(new Error("Database error"));

      await getBudgets(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error fetching budgets",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });

  describe("addSavingTarget", () => {
    it("should return 400 if amount, goal, or month is missing", async () => {
      req.body = { amount: 500 };

      await addSavingTarget(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: "Amount, goal, and month are required",
      });
    });

    it("should add a saving target successfully", async () => {
      const mockSavingTarget = {
        _id: "target123",
        userId: "user123",
        amount: 500,
        goal: "Emergency Fund",
        month: "January",
      };

      req.body = {
        amount: 500,
        goal: "Emergency Fund",
        month: "January",
      };

      budgetModel.mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockSavingTarget),
      }));

      await addSavingTarget(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Saving target added successfully",
          savingTarget: mockSavingTarget,
        }),
      );
    });

    it("should return 500 if save fails", async () => {
      req.body = {
        amount: 500,
        goal: "Emergency Fund",
        month: "January",
      };

      budgetModel.mockImplementation(() => ({
        save: jest.fn().mockRejectedValue(new Error("Database error")),
      }));

      await addSavingTarget(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error adding saving target",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });

  describe("getSavingTargets", () => {
    it("should return all saving targets for the user", async () => {
      const mockSavingTargets = [
        {
          _id: "target1",
          userId: "user123",
          amount: 500,
          goal: "Emergency Fund",
        },
        {
          _id: "target2",
          userId: "user123",
          amount: 1000,
          goal: "Vacation",
        },
      ];

      budgetModel.find = jest.fn().mockResolvedValue(mockSavingTargets);

      await getSavingTargets(req, res, next);

      expect(budgetModel.find).toHaveBeenCalledWith({
        userId: "user123",
        goal: { $exists: true },
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        savingTargets: mockSavingTargets,
      });
    });

    it("should return 500 if fetch fails", async () => {
      budgetModel.find = jest
        .fn()
        .mockRejectedValue(new Error("Database error"));

      await getSavingTargets(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error fetching saving targets",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });
});
