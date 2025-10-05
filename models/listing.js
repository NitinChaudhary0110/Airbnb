const mongoose = require('mongoose');
let Review = require("./reviews.js");
const { required } = require('joi');

let Schema = mongoose.Schema;

let listingSchema = new Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    image: {
        url:String,
        filename:String
    },
    price: {
        type: Number,
    },
    location: {
        type: String,
    },
    country: {
        type: String,
    },
    reviews: [
        {
            type: Schema.Types.ObjectId,
            ref: "Review",
        }
    ],
     
    owner:{
        type:Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    geometry:{
        type:{
            type:String,
            enum:['Point'],
            required:true,
        },
        coordinates:{
             type:[Number],
             required:true,
        }
    }

});


listingSchema.post("findOneAndDelete", async (listing) => {
    if (listing) {
        await Review.deleteMany({ _id: { $in: listing.reviews } });

    }
}

)
//Models

let Listing = mongoose.model("Listing", listingSchema);

module.exports = Listing;