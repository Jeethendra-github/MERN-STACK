const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");


module.exports.createReview = async (req, res) => {
    const { id } = req.params;

    const listing = await Listing.findById(id);
    if (!listing) {
        throw new ExpressError("Listing not found", 404);
    }

    // review comes from form: review[rating], review[comment]
    const review = new Review(req.body.review);
    review.author = req.user._id; // set author
    await review.save();

    // store review id in listing
    listing.reviews.push(review._id);
    await listing.save();

    req.flash("success", "New review created");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteReview = async (req, res) => {
    const { id, reviewId } = req.params;

    // pull reviewId from listing.reviews array
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });

    // delete review document
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review deleted");
    res.redirect(`/listings/${id}`);
};
