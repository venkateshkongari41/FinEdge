const UserModel = require("../Models/UserModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function register(req, res) {
  // Registration logic here
  const { username, password } = req.body;
  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }
  const userObject = new UserModel({
    username,
    password: bcrypt.hashSync(password, 10),
    preferences: {
      currency: "USD",
    },
  });

  try {
    const response = await userObject.save();
    res
      .status(201)
      .json({ message: "User registered successfully", user: response });
  } catch (error) {
    return res.status(500).json({ message: "Error registering user" });
  }

  // Validate input, hash password, save user to database, etc.
  res.status(201).json({ message: "User registered successfully" });
}

async function login(req, res) {
  // Login logic here
  const { username, password } = req.body;
  if (!username || !password) {
    return res
      .status(400)
      .json({ message: "Username and password are required" });
  }

  try {
    const user = await UserModel.findOne({ username });
    console.log("User found:", user);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({ message: "User logged in successfully", token });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Error logging in", error });
  }
}

module.exports = {
  register,
  login,
};
