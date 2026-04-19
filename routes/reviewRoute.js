const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn,validateReview } = require("../middleware.js");
const reviewController=require("../controllers/reviewController.js");

//Review
//Review Post 
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.postReview));

//Review delete
router.delete("/:reviewId",isLoggedIn, wrapAsync(reviewController.destroyReview));

 module.exports = router;