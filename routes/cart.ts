import express from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { addtocart } from "../modules/cart/cart.controller";
import { addtocartValidationSchema } from "../modules/cart/cart.validator";
import { validate } from "../middleware/validate";

const Router = express.Router();

Router.get(
  "/addtocart",
  authMiddleware,
  validate(addtocartValidationSchema),
  addtocart,
);

export default Router;
