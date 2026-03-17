const mongoose = require("mongoose");

const Login = mongoose.Schema({
    Username : String,
    Email : String,
    Pass : String
});

module.exports = mongoose.model("Login", Login);