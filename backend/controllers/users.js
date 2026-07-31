const User = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// User Signup Controller (Simple & Clean)
module.exports.signup = async (req, res) => {
  const { username, email, password } = req.body;

  const existingUser = await User.findOne({ $or: [{ email }, { username }] });
  if (existingUser) {
    return res.status(400).json({ success: false, message: "Username or Email already registered!" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    username,
    email,
    password: hashedPassword,
  });

  await newUser.save();

  const token = jwt.sign(
    { id: newUser._id, username: newUser.username, email: newUser.email },
    process.env.JWT_SECRET || "wanderlust_jwt_super_secret_key_2026",
    { expiresIn: "7d" }
  );

  res.status(201).json({
    success: true,
    message: "Registration successful! Welcome to Wanderlust.",
    token,
    user: { id: newUser._id, username: newUser.username, email: newUser.email },
  });
};

// User Login Controller (Simple & Clean with Debug Logs)
module.exports.login = async (req, res) => {
  const { username, password } = req.body;
  console.log("LOGIN REQUEST BODY:", req.body);

  const user = await User.findOne({ username });
  console.log("USER FOUND IN DB:", user ? user.username : "NONE");

  if (!user) {
    return res.status(400).json({ success: false, message: "Invalid username or password." });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  console.log("BCRYPT COMPARE RESULT:", isMatch);

  if (!isMatch) {
    return res.status(400).json({ success: false, message: "Invalid username or password." });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username, email: user.email },
    process.env.JWT_SECRET || "wanderlust_jwt_super_secret_key_2026",
    { expiresIn: "7d" }
  );

  res.json({
    success: true,
    message: "Welcome back! Logged in successfully.",
    token,
    user: { id: user._id, username: user.username, email: user.email },
  });
};

// Get current logged-in user profile
module.exports.getMe = async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");
  if (!user) {
    return res.status(404).json({ success: false, message: "User not found." });
  }
  res.json({ success: true, user });
};
