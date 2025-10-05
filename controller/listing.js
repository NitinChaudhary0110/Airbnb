let Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index= async (req, res) => {
    let AllListing = await Listing.find({});
    res.render("listings/index.ejs", { AllListing });
};

module.exports.renderNewForm=(req, res) => {
  
    res.render("listings/new.ejs");
}

module.exports.showRoute= async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!listing){
     req.flash("error","Listing your requested for does not exist");
     res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
};

module.exports.renderShowRoute=async (req, res, next) => {
     let response = await geocodingClient.forwardGeocode({
         query: req.body.listing.location,
         limit: 1,
          })
         .send();

    let url=req.file.path;
    let filename=req.file.filename;
    // console.log(url,"..",filename);
    let newlisting = new Listing(req.body.listing);
    newlisting.owner=req.user._id;
    newlisting.image={url,filename};

    newlisting.geometry=response.body.features[0].geometry;

    await newlisting.save();
    req.flash("success","New listing created");
    res.redirect("/listings");


};

module.exports.editRoute=async (req, res) => {
    let { id } = req.params;
    let data = await Listing.findById(id)
    if(!data){
        req.flash("error","Listing your requested for does not exits");
        res.redirect("/listings");
    }

    let originalImageurl=data.image.url;
    originalImageurl=originalImageurl.replace("/upload","/upload/,w_250");
    res.render("listings/edit.ejs", { data ,originalImageurl });
};

module.exports.updateRoute=async (req, res, next) => {
    let { id } = req.params;
    let listing=await Listing.findByIdAndUpdate(id, { ...req.body.listing });
    if(typeof req.file !=="undefined"){
    let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
    }
    req.flash("success","listing updated");
    res.redirect(`/listings/${id}`);


};

module.exports.deleteRoute=async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
     req.flash("success","listing Deleted");
    res.redirect("/listings");
};