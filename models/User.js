const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    email: String,
    passwordHash: String,
    bio: String,
    profilePic: String,
    links: [
        {
            title: String,
            url: String,
            icon: String
        }
    ]
});

module.exports = mongoose.model("User", UserSchema);