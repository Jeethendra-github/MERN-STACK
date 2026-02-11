const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const Review = require("./reviews");

const listingSchema = new mongoose.Schema({
  title:
  {
    type: String,
    required: true
  },

  description:
  {
    type: String,
    required: true
  },

  image:
  {   // single object, not array
    filename: String,
    url:
    {
      type: String,
      required: true
    },
  },

  price: { type: Number, required: true },
  location: { type: String, required: true },
  country: { type: String, required: true },
  reviews: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Review'
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref: "User"
  },
});

listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;

