require("dotenv").config({ path: ".env.test" });

// Mock mongoose connection for tests
jest.mock("mongoose", () => ({
  ...jest.requireActual("mongoose"),
  connect: jest.fn().mockResolvedValue({}),
}));
