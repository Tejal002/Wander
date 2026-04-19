const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://localhost:27017/Wander";

async function main() {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("Connected to MongoDB!");

    await initDB();
  } catch (err) {
    console.error(err);
  } finally {
    mongoose.connection.close();
  }
}

async function initDB() {
  // Delete existing listings
  await Listing.deleteMany({});

  // Add owner field to each listing
  const listingsWithOwner = initData.data.map((obj) => ({
    ...obj,
    owner: "68b851e565b02eb27589064b", // Replace with valid user ObjectId
  }));

  // Insert all listings
  await Listing.insertMany(listingsWithOwner);
  console.log("Database initialized with listings!");
}

main();
