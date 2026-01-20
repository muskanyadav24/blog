const express = require("express");
const bodyParser = require("body-parser");
const expressSession = require("express-session");
const passport = require("passport");
const app = express();

const connectDB = require("./db/blogDB");

const authRoute = require("./routes/authRoute");

connectDB();

app.set("view engine", "ejs");

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

app.use(expressSession({
        secret: "secret",
        resave: false,
        saveUninitialized: true,
    })
);

app.use(passport.initialize());
app.use(passport.session());

app.use("/", authRoute);

app.listen(3000, () => {
    console.log("Server started on port 3000");
});