const Listing = require("./models/listing.js");
const Review = require("./models/reviews.js");


module.exports.isLoggedIn=(req,res,next)=> {
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","You must be logged In first");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner=async(req,res,next)=>{
    let{id}=req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currentUser._id)){
        req.flash("error","You don't have permission to do that");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.isReviewAuthor=async(req,res,next)=>{
    let{id,reviewid}=req.params;
    let review = await Review.findById(reviewid);
    if(!review.author.equals(res.locals.currentUser._id)){
        req.flash("error","You don't have permission to do that");
        return res.redirect(`/listings/${id}`);
    }
    next();
};