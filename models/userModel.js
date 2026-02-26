const mongoose = require("mongoose");

//////////----------create user schema ---------////////
const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        required: [true, "user name is required"],

    },
    email: {
        type: String,
        required: [true, "email is required"],
        unique: true,
    },
    phoneNumber: {
        type: Number,
        required: [true, "phone number is required"],
    },
    dateOfBirth: {
        type: Date,
        required: [true, "date of birth is required"],
    },
    password: {
        type: String,
        required: [true, "password is required"],
    },
    confirmPassword: {
        type: String,
        required: [true, "confirm password is required"],
    },
    profileImage: {
        type: String,
        default: "https://cdn-icons-png.flaticon.com/512/149/149071.png"
    }

},
    { timestamps: true })

///////////----------export the module ---------/////////

module.exports = mongoose.model("User", userSchema);