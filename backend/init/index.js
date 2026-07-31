if (process.env.NODE_ENV !== "production") {
  require("dotenv").config({ path: require("path").join(__dirname, "../.env") });
}
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("Connected to MongoDB for Dynamic Geocoding Seeding...");
  })
  .catch((err) => {
    console.error("Connection Error:", err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  try {
    // 1. Clear old data
    await Listing.deleteMany({});
    await User.deleteMany({});
    console.log("Deleted old listings and users.");

    // 2. Create default Admin user with Bcrypt password
    const hashedPassword = await bcrypt.hash("admin123", 10);
    const adminUser = new User({
      username: "admin",
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    await adminUser.save();
    console.log(`Registered default Admin user: ${adminUser.username}`);

    // 3. Dynamically Geocode each listing location via Nominatim API
    const categories = ["Trending", "Rooms", "Iconic Cities", "Mountains", "Castles", "Amazing Pools", "Camping", "Farms", "Arctic"];
    console.log("Geocoding listings dynamically via Nominatim OpenStreetMap...");

    for (let i = 0; i < initData.data.length; i++) {
      const item = initData.data[i];
      let coordinates = [77.209, 28.613]; // Fallback to Delhi if API fails

      try {
        const query = encodeURIComponent(`${item.location}, ${item.country}`);
        const response = await fetch(`https://nominatim.openstreetmap.org/search?q=${query}&format=json&limit=1`, {
          headers: {
            "User-Agent": "Wanderlust-Seeder-App"
          }
        });
        const data = await response.json();
        if (data && data.length > 0) {
          coordinates = [parseFloat(data[0].lon), parseFloat(data[0].lat)];
          console.log(`[${i + 1}/${initData.data.length}] Geocoded: ${item.location}, ${item.country} ➔ [Lon: ${coordinates[0]}, Lat: ${coordinates[1]}]`);
        } else {
          console.log(`[${i + 1}/${initData.data.length}] Geocode fallback for: ${item.location}`);
        }
      } catch (err) {
        console.error(`Geocoding error for ${item.location}:`, err);
      }

      // Small 800ms delay to respect OpenStreetMap rate limits
      await new Promise((resolve) => setTimeout(resolve, 800));

      initData.data[i] = {
        ...item,
        owner: adminUser._id,
        category: categories[i % categories.length],
        geometry: {
          type: "Point",
          coordinates: coordinates,
        },
      };
    }

    // 4. Save geocoded listings to DB
    await Listing.insertMany(initData.data);
    console.log(`Successfully seeded ${initData.data.length} dynamically geocoded listings!`);

  } catch (err) {
    console.error("Seeding error:", err);
  } finally {
    mongoose.connection.close();
    console.log("Database connection closed.");
  }
};

initDB();
