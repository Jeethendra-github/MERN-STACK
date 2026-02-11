const express = require('express');
const mongoose = require('mongoose');
const app = express();
const Listing = require('./models/listing');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');

app.engine('ejs', ejsMate);

const mongo = "mongodb://localhost:27017/wanderlust";

// Connect MongoDB
main()
   .then(() => console.log('MongoDB connected'))
   .catch(err => console.log(err));

async function main() {
  await mongoose.connect(mongo);
}

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.get("/", (req,res) => {
    res.send("Hello World");
});

// index route
app.get("/listings", async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index", { allListings }); 
});

// new route
app.get("/listings/new", (req, res) => {
    res.render("listings/new");
});

// read route
app.get("/listings/:id", async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/show", { listing });
});

// create route
app.post("/listings", async (req, res) => {
    const newListing = new Listing(req.body);
    await newListing.save();
    res.redirect(`/listings/${newListing._id}`);
});

// edit route
app.get("/listings/:id/edit", async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit", { listing });
});

// update route
app.put("/listings/:id", async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findByIdAndUpdate(id, { ...req.body });
    res.redirect(`/listings/${listing._id}`);
});

//Delete route
app.delete("/listings/:id", async (req, res) => {
    const { id } = req.params;
    await Listing.findByIdAndDelete(id);
    res.redirect("/listings");
});

// start server
app.listen(8000, () => {
    console.log('Server is listening on port 8000');
});



