const express = require("express");
const router = express.Router({mergeParams:true});
const Listing =require("../models/listing.js");
const Review =require("../models/reviews.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema,reviewSchema} = require("../schema.js");
const {isLoggedIn,isReviewAuthor} = require("../middleware.js");



// Review Validation(Server-joi)
const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map(el => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    }

    next();
};


// Review ROute
// create Review Path
router.post("/",isLoggedIn,validateReview,async(req,res)=>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author=req.user._id;  

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    console.log("New review is Saved")
    req.flash("success","Successfully added a new review");
    res.redirect(`/listings/${listing._id}`);
});

router.delete("/:reviewid",isLoggedIn,isReviewAuthor,wrapAsync(async(req,res)=>{
    let {id,reviewid}=req.params;
    await Review.findByIdAndDelete(reviewid);
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewid}});
    req.flash("success","Successfully deleted the review");
    res.redirect(`/listings/${id}`);
    console.log("Review removed successfully");

}));


module.exports=router;