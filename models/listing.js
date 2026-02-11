const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({ 
    title:{
        type: String,
        required: true,
    },
    description:{
        type: String,
        required: true,
    },

   
    image: {
        filename: {
            type: String,
            default: "listingimage"
        },
        url:{
        type: String,
        default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?...",
        }
    
    },

    price:{
        type: Number,
        required: true,
    },
    location: {
        type: String,
        required: true,
    },
    country:{
        type: String,
        required: true,
    },
});

const Listing = mongoose.model('Listing', listingSchema);
module.exports = Listing;

