let express=require("express");
const wrapAsync = require("../utils/wrapAsync.js");
// let Listing = require("../models/listing.js");



const {isLoggedIn}=require("../middleware.js");
const {isOwner,validateListing}=require("../middleware.js");
let router=express.Router();
const listingcontroller=require("../controller/listing.js");

//multer
const multer  = require('multer')
const {storage}=require("../cloudconfig.js")
const upload = multer({storage})


//index,create Route
router.route("/")
.get(wrapAsync(listingcontroller.index))
.post(isLoggedIn,upload.single("listing[image]"),validateListing,wrapAsync(listingcontroller.renderShowRoute));



//Get DBS
router.get("/new", isLoggedIn,(listingcontroller.renderNewForm));


//Show,update,delete
router.route("/:id")
.get(listingcontroller.showRoute)
.patch(isLoggedIn, isOwner,upload.single("listing[image]"),validateListing, wrapAsync(listingcontroller.updateRoute))
.delete(isLoggedIn,isOwner,listingcontroller.deleteRoute);



//Edit Route

router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingcontroller.editRoute));


module.exports=router;