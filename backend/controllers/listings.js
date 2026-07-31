const Listing = require("../models/listing");

// Get all listings (support optional search & category filter)
module.exports.index = async (req, res) => {
  const { category, search } = req.query;
  let filter = {};

  if (category && category !== "All") {
    filter.category = category;
  }

  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: "i" } },
      { location: { $regex: search, $options: "i" } },
      { country: { $regex: search, $options: "i" } },
    ];
  }

  const allListings = await Listing.find(filter).populate("owner", "username email");
  res.json({ success: true, count: allListings.length, listings: allListings });
};

// Get single listing details by ID
module.exports.showListing = async (req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id)
    .populate({
      path: "reviews",
      populate: {
        path: "author",
        select: "username email",
      },
    })
    .populate("owner", "username email");

  if (!listing) {
    return res.status(404).json({ success: false, message: "Listing you requested for does not exist!" });
  }
  res.json({ success: true, listing });
};

// Create a new listing with geocoding & Cloudinary image upload
module.exports.createListing = async (req, res) => {
  const listingData = req.body.listing ? JSON.parse(req.body.listing) : req.body;
  const newListing = new Listing(listingData);

  // Set owner to logged-in user ID
  newListing.owner = req.user.id;

  // Set Cloudinary Image URL
  if (req.file) {
    newListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  } else if (!newListing.image || !newListing.image.url) {
    newListing.image = {
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
      filename: "default_image",
    };
  }

  // Fetch coordinates from OpenStreetMap Nominatim Geocoding API
  try {
    const query = encodeURIComponent(newListing.location);
    const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1`, {
      headers: { "User-Agent": "Wanderlust-MERN-Student-App" }
    });
    const data = await response.json();
    if (data && data.length > 0) {
      newListing.geometry = {
        type: "Point",
        coordinates: [parseFloat(data[0].lon), parseFloat(data[0].lat)],
      };
    } else {
      newListing.geometry = { type: "Point", coordinates: [77.209, 28.613] };
    }
  } catch (err) {
    console.error("Geocoding error:", err);
    newListing.geometry = { type: "Point", coordinates: [77.209, 28.613] };
  }

  await newListing.save();
  res.status(201).json({ success: true, message: "New Listing Created Successfully!", listing: newListing });
};

// Update an existing listing with Cloudinary image upload
module.exports.updateListing = async (req, res) => {
  const { id } = req.params;
  const listingData = req.body.listing ? JSON.parse(req.body.listing) : req.body;

  // Geocode location if updated
  let geometry;
  if (listingData.location) {
    try {
      const query = encodeURIComponent(listingData.location);
      const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1`, {
        headers: { "User-Agent": "Wanderlust-MERN-Student-App" }
      });
      const data = await response.json();
      if (data && data.length > 0) {
        geometry = {
          type: "Point",
          coordinates: [parseFloat(data[0].lon), parseFloat(data[0].lat)],
        };
      }
    } catch (err) {
      console.error("Geocoding update error:", err);
    }
  }

  const updateData = { ...listingData };
  if (geometry) {
    updateData.geometry = geometry;
  }

  let listing = await Listing.findByIdAndUpdate(id, updateData, { new: true });

  // Update image if new file uploaded to Cloudinary
  if (req.file) {
    listing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
    await listing.save();
  }

  res.json({ success: true, message: "Listing Updated Successfully!", listing });
};

// Delete a listing by ID
module.exports.destroyListing = async (req, res) => {
  const { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.json({ success: true, message: "Listing Deleted Successfully!" });
};
