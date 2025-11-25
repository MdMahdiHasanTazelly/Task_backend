import bcrypt from 'bcrypt';
import jwt from "jsonwebtoken";

import { User } from "../models/user.model.js";


export const logout = async (req, res) => {
    try {

        const { token } = req.body;
        if (!token) return res.status(400).json({ message: "Invalud token" });

        const user = await User.findOne({ token });
        if (!user) return res.status(400).json({ message: "No such user!" });

        if (user.token === token) {
            delete user.token;
            await user.save();

            return res.status(200).json({ message: "Logged out!" });
        }



    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
}


export const register = async (req, res) => {
    try {

        const { firstname, lastname, email, password } = req.body;


        if (!firstname || !lastname || !email || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists!" });

        const hasdhedPassword = await bcrypt.hash(password, 10);

        const token = jwt.sign(
            { email, password },
            process.env.JWT_SECRET,
        );

        const newUser = new User({
            firstname, lastname, email,
            password: hasdhedPassword,
            token
        });

        await newUser.save();


        return res.status(200).json({ token, message: "User registered!" });



    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }

};




export const login = async (req, res) => {
    try {

        const { email, password } = req.body;

        if (!email || !password) return res.status(400).json({ message: "All fields are required." });

        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: "User dosen't exist." });


        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials." });

        const token = jwt.sign(
            { email, password },
            process.env.JWT_SECRET,
        );

        await User.updateOne({ _id: user._id },
            { $set: { token: token } });

        return res.json({ token, message: "User logged in." });


    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
}