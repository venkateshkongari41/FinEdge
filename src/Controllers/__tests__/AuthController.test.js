const { register, login } = require("../AuthController");
const UserModel = require("../../Models/UserModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Mock the UserModel
jest.mock("../../Models/UserModel");
jest.mock("bcrypt");
jest.mock("jsonwebtoken");

describe("AuthController", () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      body: {},
      headers: {},
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe("register", () => {
    it("should return 400 if username or password is missing", async () => {
      req.body = { username: "testuser" };

      await register(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: "Username and password are required",
      });
    });

    it("should register a new user successfully", async () => {
      const mockUser = {
        _id: "123",
        username: "testuser",
        password: "hashedPassword",
        preferences: { currency: "USD" },
      };

      req.body = {
        username: "testuser",
        password: "password123",
      };

      bcrypt.hashSync.mockReturnValue("hashedPassword");
      UserModel.mockImplementation(() => ({
        save: jest.fn().mockResolvedValue(mockUser),
      }));

      await register(req, res);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "User registered successfully",
        }),
      );
    });

    it("should return 500 if database save fails", async () => {
      req.body = {
        username: "testuser",
        password: "password123",
      };

      bcrypt.hashSync.mockReturnValue("hashedPassword");
      UserModel.mockImplementation(() => ({
        save: jest.fn().mockRejectedValue(new Error("Database error")),
      }));

      await register(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith({
        message: "Error registering user",
      });
    });
  });

  describe("login", () => {
    it("should return 400 if username or password is missing", async () => {
      req.body = { username: "testuser" };

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith({
        message: "Username and password are required",
      });
    });

    it("should return 404 if user not found", async () => {
      req.body = {
        username: "nonexistent",
        password: "password123",
      };

      UserModel.findOne = jest.fn().mockResolvedValue(null);

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(res.json).toHaveBeenCalledWith({
        message: "User not found",
      });
    });

    it("should return 401 if password is invalid", async () => {
      const mockUser = {
        _id: "123",
        username: "testuser",
        password: "hashedPassword",
      };

      req.body = {
        username: "testuser",
        password: "wrongPassword",
      };

      UserModel.findOne = jest.fn().mockResolvedValue(mockUser);
      bcrypt.compareSync.mockReturnValue(false);

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(401);
      expect(res.json).toHaveBeenCalledWith({
        message: "Invalid password",
      });
    });

    it("should login successfully and return a token", async () => {
      const mockUser = {
        _id: "123",
        username: "testuser",
        password: "hashedPassword",
      };

      req.body = {
        username: "testuser",
        password: "password123",
      };

      process.env.JWT_SECRET = "test_secret";

      UserModel.findOne = jest.fn().mockResolvedValue(mockUser);
      bcrypt.compareSync.mockReturnValue(true);
      jwt.sign.mockReturnValue("mockToken123");

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "User logged in successfully",
          token: "mockToken123",
        }),
      );
    });

    it("should return 500 if database error occurs", async () => {
      req.body = {
        username: "testuser",
        password: "password123",
      };

      UserModel.findOne = jest
        .fn()
        .mockRejectedValue(new Error("Database error"));

      await login(req, res);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: "Error logging in",
        }),
      );
    });
  });
});
