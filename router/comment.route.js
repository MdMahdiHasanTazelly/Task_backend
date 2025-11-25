import { Router } from "express";
import { createComment, addLike, getUser } from "../controller/comment.controller.js";
import { isLoggedIn } from "../uitils/midddleware.js";

const router = Router();

router.route('/createComment/:postId').post(isLoggedIn, createComment);


router.route('/addLike/:postId').post(isLoggedIn, addLike);

router.route('/getLoggedinUser').post(getUser);

export default router;