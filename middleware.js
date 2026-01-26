const Listing = require("./models/listing.js");
const Reviews = require("./models/reviews.js");
const { listingSchema, reviewSchema } = require('./schema.js');

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "you must be logged in to create listing!");
        return res.redirect("/login");
    }
    next();
};


module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};


module.exports.isOwner = async (req, res, next) => {
    const { id } = req.params
    let listing = Listing.findById(id);
    if (!listing.owner || !res.locals.currUser ||
        !listing.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You don't have permission to edit");
        res.redirect(`/listings/${id}`);
        return;
    }
    next();
};

module.exports.validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};


module.exports.validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}


module.exports.isReviewOwner = async (req, res, next) => {
    const { id, reviewId } = req.params
    let review = Reviews.findById(reviewId);
    if (!review.owner || !res.locals.currUser ||
        !review.owner.equals(res.locals.currUser._id)) {
        req.flash("error", "You are not the author of this review");
        res.redirect(`/listings/${id}`);
        return;
    }
    next();
};
