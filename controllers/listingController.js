const Listing = require("../models/listing.js");
const Review=require("../models/review.js");
const geocoding = require('@aashari/nodejs-geocoding');

module.exports.getAllListing= async (req, res) => {
    const allListing = await Listing.find({}).populate({
        path: "reviews",   // matches schema field
        model: "Review",   // optional (ref already says Review)
    });

    res.render("listing/index.ejs", { allListing });
};

module.exports.renderForm=(req, res) => {
    res.render("listing/new.ejs");
}


module.exports.postNewListing = async (req, res) => {
  try {
    // Check if file exists
    if (!req.file) {
      req.flash("error", "Image upload failed!");
      return res.redirect("/listing/new");
    }

    // For Cloudinary
    const { path: url, filename } = req.file; 

    // Make sure we actually got values
    if (!url || !filename) {
      req.flash("error", "Invalid file data!");
      return res.redirect("/listing/new");
    }

    const listing = new Listing(req.body.listing);
    listing.owner = req.user._id;
    listing.image = { url, filename };
    const locations = await geocoding.encode(listing.location);
    console.log(locations[0]);
    listing.coordinates.coordinates=[locations[0].longitude,locations[0].latitude];
    console.log( listing.coordinates.coordinates);
    await listing.save();

    req.flash("success", "New listing is created!");
    res.redirect("/listing");
  } catch (err) {
    console.log(err);
    req.flash("error", "Something went wrong!");
    res.redirect("/listing/new");
  }
};

module.exports.getAListing=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id).populate({
        path:"reviews",
        populate:{
            path:"author",
        },
    }).populate("owner");
    
    if (!listing) {
        req.flash("error", "Listing not Found!");
        return res.redirect("/listing");
    }
    res.render("listing/show.ejs", { listing, currUser: req.user });
};

module.exports.renderEditForm=async (req, res) => {
    const { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listing");
    }

    res.render("listing/edit.ejs", { listing });
};

module.exports.updatetListing = async (req, res) => {
    const { id } = req.params;
    if (!req.body || !req.body.listing) {
        console.error("❌ req.body or req.body.listing is missing!");
        req.flash("error", "Invalid form data");
        return res.redirect(`/listing/${id}/edit`);
    }

    const updatedListing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { new: true });

    if (req.file) {
        updatedListing.image = { url: req.file.path, filename: req.file.filename };
        await updatedListing.save();
    }

    req.flash('success', 'Listing updated!');
    res.redirect(`/listing/${id}`);
};

module.exports.destroyListing=async (req, res) => {
    const { id } = req.params;
    const deleted = await Listing.findByIdAndDelete(id);
    if (!deleted) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listing");

    }
    req.flash("success", "listing is deleted!");
    res.redirect("/listing");
};