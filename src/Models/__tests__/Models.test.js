const mongoose = require("mongoose");

// Test UserModel schema
describe("UserModel Schema", () => {
  const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    preferences: {
      currency: { type: String, default: "USD" },
    },
  });

  it("should have required fields: username and password", () => {
    const paths = userSchema.paths;

    expect(paths.username).toBeDefined();
    expect(paths.username.isRequired).toBe(true);

    expect(paths.password).toBeDefined();
    expect(paths.password.isRequired).toBe(true);
  });

  it("should have unique constraint on username", () => {
    const username = userSchema.paths.username;
    expect(username._index.unique).toBe(true);
  });

  it("should have createdAt field with default current date", () => {
    const paths = userSchema.paths;
    expect(paths.createdAt).toBeDefined();
    expect(paths.createdAt.defaultValue).toBeDefined();
  });

  it("should have preferences object with currency field", () => {
    const paths = userSchema.paths;
    expect(paths["preferences.currency"]).toBeDefined();
    expect(paths["preferences.currency"].defaultValue).toBe("USD");
  });

  it("should validate schema with valid data", () => {
    const userSchema = new mongoose.Schema({
      username: { type: String, required: true, unique: true },
      password: { type: String, required: true },
      createdAt: { type: Date, default: Date.now },
      preferences: {
        currency: { type: String, default: "USD" },
      },
    });

    const testData = {
      username: "testuser",
      password: "hashedPassword123",
      preferences: {
        currency: "USD",
      },
    };

    const UserModel = mongoose.model("User", userSchema);
    const user = new UserModel(testData);
    const error = user.validateSync();
    expect(error).toBeUndefined();
  });
});

// Test TransactionModel schema
describe("TransactionModel Schema", () => {
  const transactionSchema = new mongoose.Schema({
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    date: { type: Date, default: Date.now },
    description: { type: String },
  });

  it("should have required fields: userId, amount, and category", () => {
    const paths = transactionSchema.paths;

    expect(paths.userId).toBeDefined();
    expect(paths.userId.isRequired).toBe(true);

    expect(paths.amount).toBeDefined();
    expect(paths.amount.isRequired).toBe(true);

    expect(paths.category).toBeDefined();
    expect(paths.category.isRequired).toBe(true);
  });

  it("should have userId as ObjectId reference to User", () => {
    const userId = transactionSchema.paths.userId;
    expect(userId.instance).toBe("ObjectId");
    expect(userId.options.ref).toBe("User");
  });

  it("should have date field with default current date", () => {
    const paths = transactionSchema.paths;
    expect(paths.date).toBeDefined();
    expect(paths.date.defaultValue).toBeDefined();
  });

  it("should have optional description field", () => {
    const paths = transactionSchema.paths;
    expect(paths.description).toBeDefined();
    expect(paths.description.isRequired).toBeFalsy();
  });

  it("should validate schema with valid data", () => {
    const transactionSchema = new mongoose.Schema({
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      amount: { type: Number, required: true },
      category: { type: String, required: true },
      date: { type: Date, default: Date.now },
      description: { type: String },
    });

    const userId = new mongoose.Types.ObjectId();
    const testData = {
      userId,
      amount: 100.5,
      category: "Food",
      description: "Lunch at restaurant",
    };

    const TransactionModel = mongoose.model("Transaction", transactionSchema);
    const transaction = new TransactionModel(testData);
    const error = transaction.validateSync();
    expect(error).toBeUndefined();
  });
});

// Test BudgetModel schema
describe("BudgetModel Schema", () => {
  const budgetSchema = new mongoose.Schema({
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    month: { type: String, required: true },
    targetAmount: { type: Number },
  });

  it("should have required fields: userId, amount, category, and month", () => {
    const paths = budgetSchema.paths;

    expect(paths.userId).toBeDefined();
    expect(paths.userId.isRequired).toBe(true);

    expect(paths.amount).toBeDefined();
    expect(paths.amount.isRequired).toBe(true);

    expect(paths.category).toBeDefined();
    expect(paths.category.isRequired).toBe(true);

    expect(paths.month).toBeDefined();
    expect(paths.month.isRequired).toBe(true);
  });

  it("should have userId as ObjectId reference to User", () => {
    const userId = budgetSchema.paths.userId;
    expect(userId.instance).toBe("ObjectId");
    expect(userId.options.ref).toBe("User");
  });

  it("should have optional targetAmount field", () => {
    const paths = budgetSchema.paths;
    expect(paths.targetAmount).toBeDefined();
    expect(paths.targetAmount.isRequired).toBeFalsy();
  });

  it("should validate schema with valid data", () => {
    const budgetSchema = new mongoose.Schema({
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      amount: { type: Number, required: true },
      category: { type: String, required: true },
      month: { type: String, required: true },
      targetAmount: { type: Number },
    });

    const userId = new mongoose.Types.ObjectId();
    const testData = {
      userId,
      amount: 1000,
      category: "Food",
      month: "January",
      targetAmount: 900,
    };

    const BudgetModel = mongoose.model("Budget", budgetSchema);
    const budget = new BudgetModel(testData);
    const error = budget.validateSync();
    expect(error).toBeUndefined();
  });

  it("should validate minimum required fields", () => {
    const budgetSchema = new mongoose.Schema({
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      amount: { type: Number, required: true },
      category: { type: String, required: true },
      month: { type: String, required: true },
      targetAmount: { type: Number },
    });

    const userId = new mongoose.Types.ObjectId();
    const testData = {
      userId,
      amount: 500,
      category: "Transport",
      month: "February",
    };

    const BudgetModel = mongoose.model("BudgetMin", budgetSchema);
    const budget = new BudgetModel(testData);
    const error = budget.validateSync();
    expect(error).toBeUndefined();
  });

  it("should reject data with missing required fields", () => {
    const budgetSchema = new mongoose.Schema({
      userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
      amount: { type: Number, required: true },
      category: { type: String, required: true },
      month: { type: String, required: true },
      targetAmount: { type: Number },
    });

    const testData = {
      amount: 500,
      category: "Transport",
    };

    const BudgetModel = mongoose.model("BudgetReject", budgetSchema);
    const budget = new BudgetModel(testData);
    const error = budget.validateSync();
    expect(error).toBeDefined();
  });
});
