const passport = require("passport");
const bcrypt = require("bcrypt");
const User = require("../models/user");

const index = (req, res) => {
    res.render("index");
};

const register = (req, res) => {
    res.render("pages/register");
};

const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const userExist = await User.findOne({ username });
        if (userExist) {
            return res.redirect("/register");
        }

        const hashedPassword = bcrypt.hashSync(password, 10);
        await User.create({
            username, email, password: hashedPassword   
        });

        res.redirect("/login");

    } catch (error) {
        console.log("Error in registerUser", error);
    }
};

const login = (req, res) => {
    res.render("pages/login");
};

const loginUser = (req, res, next) => {
    passport.authenticate("local", (err, user) => {
        if (err) return next(err);

        if (!user) {
            return res.render("pages/login", {
                error: "Invalid email or password"
            });
        }

        req.logIn(user, (err) => {
            if (err) return next(err);
            res.redirect("/home");
        });
    })(req, res, next);
};


module.exports = { index, register, registerUser, login, loginUser };