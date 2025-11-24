import { Router } from "express";
import { createPost, getAllPosts } from "../controller/post.controller.js";
import { isLoggedIn } from "../uitils/midddleware.js";

const router = Router();

router.route('/createPost').post(createPost);

router.route('/getAllPosts').post(isLoggedIn, getAllPosts);


export default router;