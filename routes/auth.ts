import { Router } from "express";
import { authController } from "../controllers/authController";

const authRouter = Router();

authRouter.route("/auth/login")
.post(authController.login);

authRouter.route("/auth/signup")
.post(authController.signup);

export default authRouter;