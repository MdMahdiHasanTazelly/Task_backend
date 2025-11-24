import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';

import authRoutes from "./router/auth.route.js";
import postRoutes from "./router/post.route.js";
import commentRoutes from "./router/comment.route.js";


dotenv.config();

const PORT = process.env.PORT;

const app = express();

app.use(express.json());
app.use(cors({ origin: "*" }));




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
    res.json({ message: "Server is OK!" });
})


