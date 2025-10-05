let express=require("express");
let Review = require("../models/reviews.js");
const wrapAsync = require("../utils/wrapAsync.js");
let Listing = require("../models/listing.js");
let router=express.Router({mergeParams:true});//to access :id of listings in app.js
const {validatereview,isLoggedIn,isreviewAuthor}=require("../middleware.js");
const reviewController=require("../controller/reviews.js");


//post review route 
router.post("/",isLoggedIn, validatereview, wrapAsync(reviewController.postReview));

//delete review route
router.delete("/:reviewid",isLoggedIn,isreviewAuthor, wrapAsync(reviewController.destroyRoute));

module.exports=router;