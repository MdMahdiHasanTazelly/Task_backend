import { User } from "../models/user.model.js";


export const isLoggedIn = async (req, res, next) => {
    try {
        const { token } = req.body;
        if (!token) return res.status(400).json({ message: "Invalud token" });

        const user = await User.findOne({ token });

        if (!user) return res.status(400).json({ message: "Unauthorized" });

        next();

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}