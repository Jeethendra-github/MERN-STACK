const Listing = require('../models/listing');

module.exports.index= async (req, res) => {
    const allListings = await Listing.find({}).sort({ createdAt: -1 });
    res.render('listings/index', { allListings });
};

module.exports.renderNewForm= (req, res) => {
    res.render('listings/new');
};

module.exports.showListing=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id)
        .populate({
            path: 'reviews',
            options: { sort: { createdAt: -1 } }
        })
        .populate('owner');

    if (!listing) {
        req.flash('error', 'Listing you requested does not exist!');
        return res.redirect('/listings');
    }
    res.render('listings/show.ejs', { listing });
};

module.exports.createListing=async (req, res) => {
    const data = { ...req.body.listing };

    // ensure image has consistent structure: { url: '' }
    data.image = data.image ? { url: data.image } : { url: '' };

    // set owner before creating
    data.owner = req.user._id;

    const listing = new Listing(data);
    await listing.save();

    req.flash('success', 'Listing created');
    res.redirect(`/listings/${listing._id}`);
};

module.exports.renderEditForm=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash('error', 'Listing you requested does not exist!');
        return res.redirect('/listings');
    }
    res.render('listings/edit', { listing });
};

module.exports.updateListing=async (req, res) => {
    const { id } = req.params;
    const data = { ...req.body.listing };
    if (data.image) {
        data.image = { url: data.image };
    } else {
        data.image = { url: '' };
    }
    const listing = await Listing.findByIdAndUpdate(id, data, {
        new: true,
        runValidators: true,
        context: 'query'
    });
    if (!listing) {
        req.flash('error', 'Listing you requested does not exist!');
        return res.redirect('/listings');
    }
    req.flash('success', 'Listing updated successfully!');
    res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteListing=async (req, res) => {
    await Listing.findByIdAndDelete(req.params.id);
    req.flash('success', 'Listing deleted');
    res.redirect('/listings');
};

