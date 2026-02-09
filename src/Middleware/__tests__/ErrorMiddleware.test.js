const {
  errorHandler,
  notFoundHandler,
} = require("../../Middleware/ErrorMiddleware");

describe("ErrorMiddleware", () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      originalUrl: "/api/test",
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  describe("errorHandler", () => {
    it("should return error with default values", () => {
      const error = new Error("Test error");

      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          status: 500,
          message: "Test error",
          errors: [],
        }),
      );
    });

    it("should return error with custom status and message", () => {
      const error = new Error("Validation error");
      error.status = 400;

      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          status: 400,
          message: "Validation error",
        }),
      );
    });

    it("should return error with custom errors array", () => {
      const error = new Error("Validation error");
      error.status = 400;
      error.errors = ["Field 1 is required", "Field 2 must be a number"];

      errorHandler(error, req, res, next);

      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          status: 400,
          message: "Validation error",
          errors: ["Field 1 is required", "Field 2 must be a number"],
        }),
      );
    });

    it("should include stack trace in development environment", () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = "development";

      const error = new Error("Development error");
      error.status = 500;

      errorHandler(error, req, res, next);

      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          status: 500,
          message: "Development error",
          stack: expect.any(String),
        }),
      );

      process.env.NODE_ENV = originalEnv;
    });

    it("should not include stack trace in production environment", () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = "production";

      const error = new Error("Production error");
      error.status = 500;

      errorHandler(error, req, res, next);

      const callArgs = res.json.mock.calls[0][0];
      expect(callArgs.stack).toBeUndefined();

      process.env.NODE_ENV = originalEnv;
    });

    it("should return 500 error if error object has no message", () => {
      const error = new Error();

      errorHandler(error, req, res, next);

      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.json).toHaveBeenCalledWith(
        expect.objectContaining({
          success: false,
          status: 500,
          message: expect.any(String),
        }),
      );
    });
  });

  describe("notFoundHandler", () => {
    it("should create a 404 error for not found routes", () => {
      req.originalUrl = "/api/nonexistent";

      notFoundHandler(req, res, next);

      expect(res.status).toHaveBeenCalledWith(404);
      expect(next).toHaveBeenCalled();

      const errorArg = next.mock.calls[0][0];
      expect(errorArg).toBeInstanceOf(Error);
      expect(errorArg.message).toContain("/api/nonexistent");
    });

    it("should pass the error to next middleware", () => {
      notFoundHandler(req, res, next);

      expect(next).toHaveBeenCalledWith(expect.any(Error));
    });

    it("should include original URL in error message", () => {
      const testUrl = "/api/users/123/invalid";
      req.originalUrl = testUrl;

      notFoundHandler(req, res, next);

      const errorArg = next.mock.calls[0][0];
      expect(errorArg.message).toContain(testUrl);
    });
  });
});
