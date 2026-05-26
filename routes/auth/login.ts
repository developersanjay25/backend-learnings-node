import Route from "express";
import loginController from "../../modules/auth/login/login.controller";
import loginValidator from "../../modules/auth/login/login.validator";
import { validate } from "../../middleware/validate";
import { registerSchema } from "../../modules/auth/register/register.validator";
import register from "../../modules/auth/register/register.controller";

const router = Route.Router();

router.post("/login", validate(loginValidator), loginController);

router.post("/register", validate(registerSchema), register);

export default router;
