const mongoose = require("mongoose");

const connectDB = async () => {
    mongoose.connect("mongodb://localhost:27017/blogDB")
        .then(() => console.log("MongoDB connected"))
        .catch((err) => console.log(err));
}

module.exports = connectDB;