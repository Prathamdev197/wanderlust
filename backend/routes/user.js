const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const userController = require("../controllers/users");
const { isLoggedIn } = require("../middleware");

// Public User Authentication Routes
router.post("/signup", wrapAsync(userController.signup));
router.post("/login", wrapAsync(userController.login));

// Protected Profile Route
router.get("/me", isLoggedIn, wrapAsync(userController.getMe));

module.exports = router;
