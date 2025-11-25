import { Post } from "../models/post.model.js";
import { User } from "../models/user.model.js";

export const createPost = async (req, res) => {
    try {

        const { token, description, isPrivate } = req.body;

        if (!token) return res.status(400).json({ message: "Invalud token" });

        const imageUrl = req.file?.path || null;

        //console.log(token, "++++++", description, "++++++++++", isPrivate, "+++", imageUrl)

        const user = await User.findOne({ token });
        if (!user) return res.status(400).json({ message: "No such user!" });
        // if the user exists, then he is the owner of that post

        if (token !== user.token) return res.status(400).json({ message: "Unauthorized to create a post!" });

        const post = new Post({
            description, image: imageUrl, isPrivate, owner: user
        });

        await post.save();

        return res.status(200).json({ message: "Post created!" });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}


export const getAllPosts = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) return res.status(400).json({ message: "Invalud token" });

        const user = await User.findOne({ token });  //to find which posts user has liked

        const posts = await Post.find()
            .populate("owner")
            .populate({
                path: "comments",
                populate: [
                    { path: "userId" },
                    { path: "postId" }
                ]
            })
        //.populate("likes");

        // .populate("likes");

        return res.status(200).json({ posts, likedPosts: user.liked });


    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}

