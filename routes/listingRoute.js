const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");//instead of try-catch

const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listingController.js");
const multer  = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage });

router.route("/")
    // GET all listings
    .get(wrapAsync(listingController.getAllListing))
    // POST a new listing
    .post( isLoggedIn,validateListing,
        upload.single('listing[image]'), 
        wrapAsync(listingController.postNewListing));
    


// GET form to create new listing
router.get("/new", isLoggedIn, listingController.renderForm);


router.route("/:id")
    // GET specific listing by ID (show page)
    .get( wrapAsync(listingController.getAListing))
    // PUT (update) listing
    .put( isLoggedIn, isOwner,upload.single('image  '),validateListing, wrapAsync(listingController.updatetListing))

    // DELETE listing
    .delete(isLoggedIn, isOwner, wrapAsync(listingController.destroyListing));

// GET form to edit a listing
router.get("/:id/edit", isLoggedIn, isOwner, wrapAsync(listingController.renderEditForm));



module.exports = router;
