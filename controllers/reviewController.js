const Review = require("../models/review.js");
const Listing = require("../models/listing.js");

module.exports.postReview=async (req, res) => {
    const {id}=req.params;
    const listing = await Listing.findById(id);
    const review = new Review(req.body.review);
    review.username=req.user.username;
    review.author=req.user._id;
    listing.reviews.push(review);
    await listing.save();
    await review.save();
    res.redirect(`/listing/${id}`);
};

module.exports.destroyReview=async (req, res) => {
    const { id, reviewId } = req.params;
    const review=await Review.findById(reviewId);
    console.log(review.author._id);
    console.log(res.locals.currUser);
    if(!res.locals.currUser||!res.locals.currUser._id.equals(review.author._id)){
        req.flash("error","You have no access to delete");
        return res.redirect(`/listing/${id}`);
    }
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: { _id: reviewId } } });
    await Review.findByIdAndDelete(reviewId);
    console.log("review deleted!!");
    res.redirect(`/listing/${id}`);

}