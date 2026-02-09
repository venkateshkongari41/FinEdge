const {
  addTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
} = require("../TransactionController");
const TransactionModel = require("../../Models/TransactionModel");

jest.mock("../../Models/TransactionModel");

describe("TransactionController", () => {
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

  describe("addTransaction", () => {
    it("should return 400 if amount or category is missing", async () => {
      req.body = { amount: 100 };

      await addTransaction(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: "Amount and category are required",
      });
    });

    it("should add a transaction successfully", async () => {
      const mockTransaction = {
        _id: "trans123",
        userId: "user123",
        amount: 100,
        category: "Food",
        date: new Date(),
        description: "Lunch",
      };

      req.body = {
        amount: 100,
        category: "Food",
        date: new Date(),
        description: "Lunch",
      };

      TransactionModel.mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockTransaction),
      }));

      await addTransaction(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Transaction added successfully",
          transaction: mockTransaction,
        }),
      );
    });

    it("should return 500 if save fails", async () => {
      req.body = {
        amount: 100,
        category: "Food",
      };

      TransactionModel.mockImplementation(() => ({
        save: jest.fn().mockRejectedValue(new Error("Database error")),
      }));

      await addTransaction(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error adding transaction",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });

  describe("getTransactions", () => {
    it("should return all transactions for the user", async () => {
      const mockTransactions = [
        { _id: "trans1", userId: "user123", amount: 100, category: "Food" },
        { _id: "trans2", userId: "user123", amount: 50, category: "Transport" },
      ];

      TransactionModel.find = jest.fn().mockResolvedValue(mockTransactions);

      await getTransactions(req, res, next);

      expect(TransactionModel.find).toHaveBeenCalledWith({ userId: "user123" });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ transactions: mockTransactions });
    });

    it("should return 500 if fetch fails", async () => {
      TransactionModel.find = jest
        .fn()
        .mockRejectedValue(new Error("Database error"));

      await getTransactions(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error fetching transactions",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });

  describe("getTransactionById", () => {
    it("should return a transaction by ID", async () => {
      const mockTransaction = {
        _id: "trans123",
        userId: "user123",
        amount: 100,
        category: "Food",
      };

      req.params.id = "trans123";

      TransactionModel.findOne = jest.fn().mockResolvedValue(mockTransaction);

      await getTransactionById(req, res, next);

      expect(TransactionModel.findOne).toHaveBeenCalledWith({
        _id: "trans123",
        userId: "user123",
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({ transaction: mockTransaction });
    });

    it("should return 404 if transaction not found", async () => {
      req.params.id = "trans123";

      TransactionModel.findOne = jest.fn().mockResolvedValue(null);

      await getTransactionById(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: "Transaction not found",
      });
    });

    it("should return 500 if fetch fails", async () => {
      req.params.id = "trans123";

      TransactionModel.findOne = jest
        .fn()
        .mockRejectedValue(new Error("Database error"));

      await getTransactionById(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error fetching transaction",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });

  describe("updateTransaction", () => {
    it("should update a transaction successfully", async () => {
      const mockTransaction = {
        _id: "trans123",
        userId: "user123",
        amount: 150,
        category: "Food",
      };

      req.params.id = "trans123";
      req.body = {
        amount: 150,
        category: "Food",
        date: new Date(),
        description: "Dinner",
      };

      TransactionModel.findOneAndUpdate = jest
        .fn()
        .mockResolvedValue(mockTransaction);

      await updateTransaction(req, res, next);

      expect(TransactionModel.findOneAndUpdate).toHaveBeenCalledWith(
        { _id: "trans123", userId: "user123" },
        req.body,
        { new: true },
      );
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Transaction updated successfully",
          transaction: mockTransaction,
        }),
      );
    });

    it("should return 404 if transaction not found for update", async () => {
      req.params.id = "trans123";
      req.body = { amount: 150, category: "Food" };

      TransactionModel.findOneAndUpdate = jest.fn().mockResolvedValue(null);

      await updateTransaction(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: "Transaction not found",
      });
    });

    it("should return 500 if update fails", async () => {
      req.params.id = "trans123";
      req.body = { amount: 150 };

      TransactionModel.findOneAndUpdate = jest
        .fn()
        .mockRejectedValue(new Error("Database error"));

      await updateTransaction(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error updating transaction",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });

  describe("deleteTransaction", () => {
    it("should delete a transaction successfully", async () => {
      const mockTransaction = {
        _id: "trans123",
        userId: "user123",
      };

      req.params.id = "trans123";

      TransactionModel.findOneAndDelete = jest
        .fn()
        .mockResolvedValue(mockTransaction);

      await deleteTransaction(req, res, next);

      expect(TransactionModel.findOneAndDelete).toHaveBeenCalledWith({
        _id: "trans123",
        userId: "user123",
      });
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith({
        message: "Transaction deleted successfully",
      });
    });

    it("should return 404 if transaction not found for delete", async () => {
      req.params.id = "trans123";

      TransactionModel.findOneAndDelete = jest.fn().mockResolvedValue(null);

      await deleteTransaction(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: "Transaction not found",
      });
    });

    it("should return 500 if delete fails", async () => {
      req.params.id = "trans123";

      TransactionModel.findOneAndDelete = jest
        .fn()
        .mockRejectedValue(new Error("Database error"));

      await deleteTransaction(req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error deleting transaction",
        }),
      );
      expect(next).toHaveBeenCalled();
    });
  });
});
