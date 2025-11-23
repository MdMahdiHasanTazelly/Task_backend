import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';


dotenv.config();

const PORT = process.env.PORT;

const app = express();

app.use(express.json());
app.use(cors({ origin: "" }));




app.listen(PORT, async () => {
    console.log(`Listening in port ${PORT}`);
    mongoose.connect(process.env.MONGO_URL)
        .then(() => console.log(`DB is conneced.`))
        .catch((err) => console.log(err));
});


app.get("/check", async (req, res) => {
    res.json({ message: "Server is OK!" });
})


