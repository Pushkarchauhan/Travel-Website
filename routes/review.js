const express = require('express');
const router = express.Router({ mergeParams: true });
const Reviews = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const { listingSchema, reviewSchema } = require('../schema.js');
const ExpressError = require('../utils/ExpressError.js');
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, isReviewOwner } = require('../middleware.js');



const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
}

router.post(
    "/", isLoggedIn, validateReview,
    wrapAsync(async (req, res) => {
        let listing = await Listing.findById(req.params.id);
        let { id } = req.params;
        let newReview = new Reviews(req.body.review);
        newReview.author = req.user._id;
        listing.reviews.push(newReview);
        await newReview.save();
        await listing.save();
        req.flash("success", "New Review Created!");
        res.redirect(`/listings/${id}`);
    })
);

router.delete(
    "/:reviewId", isLoggedIn, isReviewOwner,
    wrapAsync(async (req, res) => {
        let { id, reviewId } = req.params;
        await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
        await Reviews.findByIdAndDelete(reviewId);
        req.flash("success", "Review Deleted");
        res.redirect(`/listings/${id}`);
    })
);

module.exports = router;
