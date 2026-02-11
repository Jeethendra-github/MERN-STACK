const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const { validateReview, isLoggedIn,isReviewAuthor  } = require("../middleware.js");
const reviewControllers = require("../controllers/reviews.js");


// CREATE review
router.post(
    "/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewControllers.createReview)
);

// DELETE review
router.delete(
    "/:reviewId",
    isReviewAuthor,
    isLoggedIn,
    wrapAsync(reviewControllers.deleteReview)
);

module.exports = router;
