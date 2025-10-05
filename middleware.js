let Listing = require("./models/listing.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema} = require("./schema.js");
const {  reviewSchema } = require("./schema.js");
let Review = require("./models/reviews.js");

module.exports.isLoggedIn=(req,res,next)=>{
   
      if(!req.isAuthenticated()){
         req.session.redirectUrl=req.originalUrl;//to redirect to the page user wanted to visit after login   
        req.flash("error","you must be login first");
        return res.redirect("/login");
    }
    next();
}

module.exports.saveredirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}

module.exports.isOwner= async(req,res,next)=>{
         let { id } = req.params;
          let listing = await Listing.findById(id);
        if(!listing.owner.equals(res.locals.currentUser._id)){
            req.flash("error","You do not have permission to do that");
            return  res.redirect(`/listings/${id}`);
        }
        next();
}


 //Joi validation middleware
module.exports.validateListing=(req,res,next)=>{
   
        let { error } = listingSchema.validate(req.body);//Joi
        if (error) {
            let errmsg = error.details.map((el) => el.message).join(",");
            next(new ExpressError(404, errmsg));
        } else {
            next();
        }
    }

    //rating joi validation middleware
module.exports.validatereview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);//Joi
    if (error) {
        let errmsg = error.details.map((el) => el.message).join(",");
        next(new ExpressError(404, errmsg));
    } else {
        next();
    }
}

module.exports.isreviewAuthor= async(req,res,next)=>{
         let {id, reviewid } = req.params;
          let review = await Review.findById(reviewid);
        if(!review.author.equals(res.locals.currentUser._id)){
            req.flash("error","You are not the author of this review");
            return  res.redirect(`/listings/${id}`);
        }
        next();
}
