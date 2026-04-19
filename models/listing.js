const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String },
    image: {
        url: String,
        filename: String
    },
    price: Number,
    location: String,
    country: String,
    reviews: [
        { type: Schema.Types.ObjectId, ref: "Review" }
    ],
    owner: { type: Schema.Types.ObjectId, ref: "User" },
    coordinates: {
  type: {
    type: String,        // GeoJSON type
    enum: ['Point'],     // must be 'Point'
    
  },
  coordinates: {
    type: [Number],      // array of numbers: [longitude, latitude]
   
  }
}
});

listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });
    }
});

module.exports = mongoose.model("Listing", listingSchema);
