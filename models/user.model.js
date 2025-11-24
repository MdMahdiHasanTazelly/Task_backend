import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({
    firstname: {
        type: String,
        required: true,
    },
    lastname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    token: {
        type: String,
    },

    liked: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
        default: [],
    }]


});

export const User = mongoose.model("User", UserSchema);
