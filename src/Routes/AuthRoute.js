const express = require("express");
const { register, login } = require("../Controllers/AuthController");
const { authLimiter } = require("../Middleware/RateLimitMiddleware");
const router = express.Router();

router.post("/register", authLimiter, register);

router.post("/login", authLimiter, login);

module.exports = router;
