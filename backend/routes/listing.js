const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync");
const listingController = require("../controllers/listings");
const { isLoggedIn, isOwner } = require("../middleware");
const multer = require("multer");
const { storage } = require("../cloudConfig");
const upload = multer({ storage });

// Listing Collection Routes: GET /api/listings and POST /api/listings
router.route("/")
  .get(wrapAsync(listingController.index))
  .post(isLoggedIn, upload.single("image"), wrapAsync(listingController.createListing));

// Single Listing Item Routes: GET, PUT, DELETE /api/listings/:id
router.route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(isLoggedIn, isOwner, upload.single("image"), wrapAsync(listingController.updateListing))
  .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

module.exports = router;
