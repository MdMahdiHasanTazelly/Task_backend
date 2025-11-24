import { Router } from "express";
import { createComment } from "../controller/comment.controller";

const router = Router();

router.route('/createComment/:postId').post(createComment);


export default router;