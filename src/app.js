const express = require("express");
const mongoose = require("mongoose");
const server = express();
require("dotenv").config();

const port = process.env.PORT;

server.use(express.json());

const authRoutes = require("./Routes/AuthRoute");
const authMiddleware = require("./Middleware/AuthMiddleware");
const transactionRoute = require("./Routes/TransactionRoute");
const { errorHandler } = require("./Middleware/ErrorMiddleware");

server.use("/users", authRoutes);
server.use("/transactions", authMiddleware, transactionRoute);
server.use(errorHandler);
const DB_NAME = process.env.DB_NAME;
const DB_URI = process.env.MONGO_URI + DB_NAME;

mongoose
  .connect(DB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

server.listen(port, () => {
  console.log("Server is running on http://localhost:3000");
});

server.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

module.exports = server;
