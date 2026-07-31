if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: require("path").join(__dirname, ".env") });
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const cors = require("cors");
const ExpressError = require("./utils/ExpressError");

// Route Imports
const listingRouter = require("./routes/listing");
const reviewRouter = require("./routes/review");
const userRouter = require("./routes/user");

// Database URL Configuration
const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

// Connect to MongoDB Atlas / Local MongoDB
main()
  .then(() => {
    console.log(`Connected to DB successfully (${dbUrl.includes("mongodb.net") ? "Atlas Cloud DB" : "Local DB"})`);
  })
  .catch((err) => {
    console.error("DB Connection Error:", err);
  });

async function main() {
  await mongoose.connect(dbUrl);
}

// Enable CORS for frontend cross-origin requests
app.use(cors({
  origin: "*",
  credentials: true,
}));

// Body Parsing Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root welcome route for cloud health monitoring & root pings
app.get("/", (req, res) => {
  res.json({ success: true, message: "🚀 Wanderlust REST API Server is live and running smoothly!" });
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Wanderlust Backend REST API is running smoothly!" });
});

// API Routes Setup
app.use("/api/users", userRouter);
app.use("/api/listings", listingRouter);
app.use("/api/listings/:id/reviews", reviewRouter);

// Catch 404 for unknown endpoints
app.all("*", (req, res, next) => {
  next(new ExpressError(404, "Page or Endpoint Not Found!"));
});

// Global Error Handler Middleware (Returns JSON response)
app.use((err, req, res, next) => {
  let { statusCode = 500, message = "Something went wrong!" } = err;

  // Handle Mongoose CastError (Invalid ID format) cleanly as 404 Not Found
  if (err.name === "CastError") {
    statusCode = 404;
    message = "Listing you requested for does not exist!";
  }

  // Handle Mongoose ValidationError
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = err.message;
  }

  console.error("Error Logged:", message);
  res.status(statusCode).json({
    success: false,
    message,
    statusCode,
  });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
