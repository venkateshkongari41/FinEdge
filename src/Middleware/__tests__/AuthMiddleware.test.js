const authMiddleware = require("../AuthMiddleware");
const jwt = require("jsonwebtoken");

jest.mock("jsonwebtoken");

describe("AuthMiddleware", () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      headers: {},
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };
    next = jest.fn();
    jest.clearAllMocks();
  });

  it("should return 401 if authorization header is missing", () => {
    req.headers.authorization = undefined;

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: "Authorization header missing",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 401 if token is missing", () => {
    req.headers.authorization = "Bearer";

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: "Token missing",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should return 401 if token is invalid", () => {
    req.headers.authorization = "Bearer invalidToken";

    jwt.verify.mockImplementation(() => {
      throw new Error("Invalid token");
    });

    authMiddleware(req, res, next);

    expect(res.status).toHaveBeenCalledWith(401);
    expect(res.json).toHaveBeenCalledWith({
      message: "Invalid token",
    });
    expect(next).not.toHaveBeenCalled();
  });

  it("should call next and set userId if token is valid", () => {
    const decodedToken = { id: "user123" };

    req.headers.authorization = "Bearer validToken";

    jwt.verify.mockReturnValue(decodedToken);

    authMiddleware(req, res, next);

    expect(jwt.verify).toHaveBeenCalledWith(
      "validToken",
      process.env.JWT_SECRET,
    );
    expect(req.userId).toBe("user123");
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it("should extract token correctly from Bearer format", () => {
    const decodedToken = { id: "user456" };

    req.headers.authorization = "Bearer mySecretToken123";

    jwt.verify.mockReturnValue(decodedToken);

    authMiddleware(req, res, next);

    expect(jwt.verify).toHaveBeenCalledWith(
      "mySecretToken123",
      process.env.JWT_SECRET,
    );
    expect(req.userId).toBe("user456");
    expect(next).toHaveBeenCalled();
  });
});
