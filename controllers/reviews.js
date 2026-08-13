const Review =require("../models/reviews.js");
const Listing = require("../models/listing.js");


module.exports.createReview=async(req,res)=>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);
    newReview.author=req.user._id;  

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    console.log("New review is Saved")
    req.flash("success","Successfully added a new review");
    res.redirect(`/listings/${listing._id}`);
};

module.exports.deleteReview=async(req,res)=>{
    let {id,reviewid}=req.params;
    await Review.findByIdAndDelete(reviewid);
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:reviewid}});
    req.flash("success","Successfully deleted the review");
    res.redirect(`/listings/${id}`);
    console.log("Review removed successfully");

};