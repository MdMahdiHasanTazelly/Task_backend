import mongoose, { Schema } from "mongoose";


const PostSchema = new Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },

    description: { type: String },
    image: { type: String },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        default: [],
        ref: "User"
    }],
    comments: [{
        type: mongoose.Schema.Types.ObjectId,
        default: [],
        ref: "Comment"
    }],
    isPrivate: {
        type: Boolean,
        default: false,
    }
});


export const Post = mongoose.model("Post", PostSchema);


