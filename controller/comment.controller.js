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



