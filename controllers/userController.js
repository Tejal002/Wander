const User = require('../models/user');

module.exports.renderSignUpForm = (req, res) => {
    res.render("user/registerForm.ejs");
};

module.exports.signUp = async (req, res) => {
    const { username, email, password } = req.body;
    const newUser = new User({ username, email });
    const registerUser = await User.register(newUser, password);
    
    req.login(registerUser, (err) => {
        if (err) {
            return next(err);
        }
        req.flash("sucess", "You are successfully Register!");
        res.redirect("/listing");
    })

};

module.exports.renderLoginForm = (req, res) => {
    res.render("user/loginForm.ejs");
};

module.exports.login = (req, res) => {
    req.flash('success', "Welcome to WanderLust!");
    console.log(res.locals.redirectUrl);
    res.redirect(res.locals.redirectUrl || "/listing");
}

module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        }
        req.flash("success", "You Loggout successfully!");
        res.redirect("/listing");
    });

};