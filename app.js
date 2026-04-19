if (process.env.NODE_ENV != "production") {
    require('dotenv').config();
}



const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ExpressError = require("./utils/ExpressError.js");
const ejsMate = require("ejs-mate");
const MONGO_URL = "mongodb://localhost:27017/Wander";
const listing = require("./routes/listingRoute.js");
const review = require("./routes/reviewRoute.js");
const user = require('./routes/userRoute.js');
const cookieParser = require("cookie-parser");
const session = require('express-session');
const flash = require("connect-flash");
const passport = require('passport');
const LocalStrategy = require('passport-local');
const User = require('./models/user.js');


app.engine('ejs', ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.use(express.static(path.join(__dirname, "/public")));

app.use(cookieParser("secretCode"));
app.use(session(
    {
        secret: "secretCode",
        resave: false,
        saveUninitialized: true,
        cookie: {

        }

    }
));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());




app.use((req, res, next) => {
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
});

app.use("/listing", listing);
app.use("/listing/:id/reviews", review);
app.use("/user", user);

main()
    .then(() => {
        console.log('connected!!');
    })
    .catch(err => {
        console.log(err);
    });

app.get("/flash", (req, res) => {
    req.flash("success", "flash suceessfully!");
    res.redirect("/showFlash")
});


app.get("/", (req, res) => {
    res.send("Heyyy I'm root directory");

});



app.get("/getCookies", (req, res) => {
    console.log(req.signedCookies);
    res.send("got cookies!");
});


app.get("/sendSignedCookies", (req, res) => {
    res.cookie("color", "red", { signed: true });
    res.send("got cookies!");
});

app.get("/getCount", (req, res) => {
    if (req.session.count) {
        req.session.count++;
    }
    else {
        req.session.count = 1;
    }

    let { name = "abc" } = req.query;
    req.session.name = name || "abc";
    res.send(req.session.name);
});




// Catch-all for 404 errors
app.use((req, res, next) => {
    next(new ExpressError(404, "Page not found"));
});


//Error Handler
app.use((err, req, res, next) => {
    const { statusCode = 400, message = "something went wrong" } = err;
    res.status(statusCode).render("listing/error.ejs", { err });
});

async function main() {
    mongoose.connect(MONGO_URL);
}

app.listen(8000, () => {
    console.log("app is listening");
});