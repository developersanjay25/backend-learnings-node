import { Request, Response } from "express";
import {
  asyncAddProduct,
  asyncGetProductById,
  asyncGetProducts,
} from "./product.services";

export async function addproducts(req: Request, res: Response) {
  try {
    const product = await asyncAddProduct(req.body);
    return res.status(201).json(product.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

export async function getproducts(req: Request, res: Response) {
  try {
    const products = await asyncGetProducts();
    return res.status(200).json(products.rows);
  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

export async function getproductbyid(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const product = await asyncGetProductById(Number(id));
    return res.status(200).json(product.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error });
  }
}
