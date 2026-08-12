const express = require("express");
const router = express.Router({mergeParams:true});
const Listing =require("../models/listing.js");
const Review =require("../models/reviews.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const{isLoggedIn,isOwner} = require("../middleware.js");


// Listing Validation(Server-joi)
const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map(el => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    }

    next();
};






//index Route
router.get("/",wrapAsync(async (req,res)=>{
    
    const allListings = await Listing.find({});
    res.render("listings/index.ejs",{allListings});
}));

// new Route

router.get("/new",isLoggedIn,wrapAsync(async (req,res)=>{
    res.render("listings/new.ejs");
}));

router.post("/",isLoggedIn,validateListing,wrapAsync(async(req,res)=>{
    const newListing = new Listing(req.body.listing);
    newListing.owner=req.user._id;
    await newListing.save();
    req.flash("success","Successfully made a new listing");
    res.redirect("/listings");

}));


// show route
router.get("/:id",wrapAsync(async(req,res)=>{
    let{id}=req.params;
    const listing= await Listing.findById(id).populate({path:"reviews", populate:{path:"author"},}).populate("owner");
    if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
}));

// edit Route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(async (req,res)=>{
    let{id}=req.params;
    const listing= await Listing.findById(id);
    if(!listing){
        req.flash("error","Cannot find that listing");
        return res.redirect("/listings");
    };
    req.flash("success","Listing updated successfully");

    res.render("listings/edit.ejs",{listing});

}));

// Update Route
router.put("/:id",isLoggedIn,isOwner,validateListing,wrapAsync(async (req,res)=>{
    let{id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing},{runValidators:true});
    req.flash("success","Listing updated successfully");

    res.redirect(`/listings/${id}`);
}));

// delete Route
router.delete("/:id",isLoggedIn,isOwner,wrapAsync(async (req,res)=>{
    let{id}=req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Listing deleted successfully");
    res.redirect("/listings");
}));

module.exports=router