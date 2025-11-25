import { Router } from "express";
import { createPost, getAllPosts } from "../controller/post.controller.js";
import { isLoggedIn } from "../uitils/midddleware.js";
import parser from "../uitils/multer.js";

const router = Router();

router.route('/createPost').post(parser.single("image"), createPost);

router.route('/getAllPosts').post(isLoggedIn, getAllPosts);


export default router;