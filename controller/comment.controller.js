import { Post } from "../models/post.model.js";
import { User } from "../models/user.model.js";

export const createComment = async (req, res) => {
    try {
        const { postId } = req.params;
        const { body, token } = req.body;

        const user = await User.findOne({ token });
        if (!user) return res.status(400).json({ message: "NO such user." })

        const newComment = new Comment({ userId: user._id, postId, body });

        await newComment.save();

        return res.status(400).json({ message: "Comment posted." });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}