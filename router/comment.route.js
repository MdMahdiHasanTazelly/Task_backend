import { Router } from "express";
import { createComment } from "../controller/comment.controller.js";
import { isLoggedIn } from "../uitils/midddleware.js";

const router = Router();

router.route('/createComment/:postId').post(isLoggedIn, createComment);


export default router;