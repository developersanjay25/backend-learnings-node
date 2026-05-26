import { asyncAddToCart, asyncremovefromcart } from "./cart.services";
import { Request, Response } from "express";

export async function addtocart(req: Request, res: Response) {
  try {
    const { product_id, quantity, user_id } = req.body;
    const cart = await asyncAddToCart(product_id, quantity, user_id);
    console.log(cart);
    return res.status(200).json(cart.rows[0]);
  } catch (error) {
    return res.status(500).json({ error: error });
  }
}

// export async function removefromcart(req: Request, res: Response) {
//   try {
//     const { product_id } = req.body;
//     const cart = await asyncremovefromcart(product_id);
//     return res.status(200).json(cart.rows[0]);
//   } catch (error) {
//     return res.status(500).json({ error: error });
//   }
// }
