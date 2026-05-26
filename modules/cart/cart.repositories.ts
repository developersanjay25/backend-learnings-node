import { TABLE_NAMES } from "../../constants";
import { pool } from "../../database/connection";

const cart = TABLE_NAMES.CART;
const cart_items = TABLE_NAMES.CART_ITEMS;
export async function getCartByUserId(user_id: string) {
  return await pool.query(`SELECT * FROM ${cart} WHERE user_id = $1`, [
    user_id,
  ]);
}

export async function createCartbyUserId(user_id: string) {
  return await pool.query(`INSERT INTO ${cart} (user_id) VALUES($1)`, [
    user_id,
  ]);
}

export async function getCartsByCartId(cart_id: number) {
  return await pool.query(`SELECT * FROM ${cart_items} WHERE cart_id = $1`, [
    cart_id,
  ]);
}

export async function addCartItems({
  cart_id,
  product_id,
  quantity,
}: {
  cart_id: number;
  product_id: number;
  quantity: number;
}) {
  return await pool.query(
    `INSERT INTO ${cart_items} (cart_id, product_id, quantity) VALUES($1,$2,$3) RETURNING *`,
    [cart_id, product_id, quantity],
  );
}

export async function getCartItemByCartId(cart_id: number) {
  return await pool.query(`SELECT * FROM ${cart_items} WHERE cart_id = $1`, [
    cart_id,
  ]);
}
export async function getCartItemByProductId(
  product_id: number,
  cart_id: number,
) {
  return await pool.query(
    `SELECT * FROM ${cart_items} WHERE product_id = $1 and cart_id = $2`,
    [product_id, cart_id],
  );
}

export async function updateCartItemByCartId(
  quantity: number,
  product_id: number,
  cart_id: number,
) {
  return await pool.query(
    `UPDATE ${cart_items} SET quantity = $1 WHERE product_id = $2 and cart_id = $3 RETURNING *`,
    [quantity, product_id, cart_id],
  );
}
