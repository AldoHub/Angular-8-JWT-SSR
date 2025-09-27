import { Router } from "express";
import { postsController } from "../controllers/postsController";

const postRouter = Router();

postRouter.route("/createPost")
.post(postsController.createPost);

export default postRouter;