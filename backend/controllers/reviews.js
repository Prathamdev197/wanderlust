const Review = require("../models/review");
const Listing = require("../models/listing");

// Create a review for a specific listing
module.exports.createReview = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  if (!listing) {
    return res.status(404).json({ success: false, message: "Listing not found." });
  }

  const newReview = new Review(req.body.review);
  newReview.author = req.user.id;

  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

  // Populate author before returning
  await newReview.populate("author", "username email");

  res.status(201).json({ success: true, message: "Review posted successfully!", review: newReview });
};

// Delete a review from a listing
module.exports.destroyReview = async (req, res) => {
  const { id, reviewId } = req.params;

  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);

  res.json({ success: true, message: "Review deleted successfully!" });
};
