import express from "express";
import { authMiddleware } from "../middleware/authMiddleware";
import { validate } from "../middleware/validate";
import { productValidationSchema } from "../modules/products/product.validation";
import {
  addproducts,
  getproductbyid,
  getproducts,
} from "../modules/products/product.controller";

const router = express.Router();

router.get("/products", authMiddleware);
router.post(
  "/addproduct",
  authMiddleware,
  validate(productValidationSchema),
  addproducts,
);

router.get("/products", getproducts);
router.get("/:id", getproductbyid);
export default router;
