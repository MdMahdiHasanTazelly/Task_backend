import { User } from "../models/user.model.js";
import Comment from "../models/comment.model.js";
import { Post } from "../models/post.model.js";

export const createComment = async (req, res) => {
    try {
        const { postId } = req.params;
        const { commentBody, token } = req.body;

        const user = await User.findOne({ token });
        if (!user) return res.status(400).json({ message: "NO such user." })

        const newComment = new Comment({ userId: user._id, postId, commentBody });

        await newComment.save();

        // adds this comment id in that post
        const post = await Post.findById(postId);

        post.comments.push(newComment._id);
        await post.save();

        return res.status(400).json({ message: "Comment posted." });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}

export const getUser = async (req, res) => {
    try {
        const { token } = req.body;
        if (!token) return res.status(400).json({ message: "Invalud token" });

        const user = await User.findOne({ token });
        if (!user) return res.status(400).json({ message: "No such user exist!" });

        return res.status(200).json({ user });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}


export const addLike = async (req, res) => {
    try {
        const { token, isLiked } = req.body;
        const { postId } = req.params;

        if (!token) return res.status(400).json({ message: "Invalud token" });

        //console.log(`${isLiked}==========${token}==========${postId}`)

        const user = await User.findOne({ token });

        const post = await Post.findById(postId);
        console.log(post)
        if (!post) return res.status(400).json({ message: "No such post." });


        // If the like button clicked and the clicked user's id is NOT in the likes array
        // of that post, it means user has not liked that post till now
        // so include that user's id into likes array of that post
        if (isLiked === true && !post.likes.includes(user._id)) {
            post.likes.push(user._id); // adding like id to the post
            await post.save();

            user.liked.push(postId);  //adding posts, user liked
            await user.save();

            return res.status(200).json({ message: "Post Liked" });
        }


        //user has already liked that post and the post button is clicked agin
        // so unlike the post
        if (isLiked === true && post.likes.includes(user._id)) {
            post.likes = post.likes  //removing post from user
                .filter(_id => _id.toString() != user._id.toString());
            await post.save();

            user.liked = user.liked  //removing user from post
                .filter(_id => _id.toString() != post._id.toString());
            await user.save();

        }

        //to avoid any unwanted issues
        if (isLiked === false) {
            return res.status(400).json({ message: "Wntanted issue!" });
        }

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}



