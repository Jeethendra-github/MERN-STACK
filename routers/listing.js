const express = require('express');
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync.js');
const ExpressError = require('../utils/ExpressError.js');
const Listing = require('../models/listing.js');
const { listingSchema } = require('../schema.js');
const { isLoggedIn, isOwner,validateListing} = require('../middleware.js');
const listingController = require('../controllers/listing');


router.route("/")
.get( wrapAsync(listingController.index))
.post( isLoggedIn, validateListing, wrapAsync(listingController.createListing));

/* NEW - form to create a listing */
router.get('/new', isLoggedIn,listingController.renderNewForm);

router.route("/:id")
.get( wrapAsync(listingController.showListing))
.put( isLoggedIn, isOwner, validateListing, wrapAsync(listingController.updateListing))
.delete( isLoggedIn, isOwner, wrapAsync(listingController.deleteListing));

/* EDIT - form to edit a listing */
router.get('/:id/edit', isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;
