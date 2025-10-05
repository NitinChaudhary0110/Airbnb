let Review = require("../models/reviews.js");
let Listing = require("../models/listing.js");

module.exports.postReview=async (req, res,) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author=req.user._id;
    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();
     req.flash("success","New review created");
    res.redirect(`/listings/${listing._id}`);

};

module.exports.destroyRoute=async (req, res) => {
    let { id, reviewid } = req.params;
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewid } });
    await Review.findByIdAndDelete(reviewid);
    req.flash("success","Review deleted");
    res.redirect(`/listings/${id}`);
};