import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';

import authRoutes from "./router/auth.route.js";
import postRoutes from "./router/post.route.js";
import commentRoutes from "./router/comment.route.js";

import printAPI from './uitils/multer.js'


dotenv.config();

const PORT = process.env.PORT;

const app = express();


app.use(cors({ origin: "*" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());


app.listen(PORT, async () => {
    console.log(`Listening on port ${PORT}`);
    mongoose.connect(process.env.MONGO_URL)
        .then(() => console.log(`DB is conneced.`))
        .catch((err) => console.log(err));
});

app.use(authRoutes);

app.use(postRoutes);

app.use(commentRoutes);


app.get("/check", async (req, res) => {
    printAPI();
    res.json({ message: "Server is OK!" });
})


