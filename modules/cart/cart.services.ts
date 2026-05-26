import {
  addCartItems,
  createCartbyUserId,
  getCartByUserId,
  getCartItemByCartId,
  getCartItemByProductId,
  updateCartItemByCartId,
} from "./cart.repositories";

export async function asyncAddToCart(
  product_id: number,
  quantity: number,
  user_id: string,
) {
  try {
    let cart: any = await getCartByUserId(user_id);

    if (!cart.rowCount) {
      cart = await createCartbyUserId(user_id);

      cart = cart.rows[0];
    } else {
      cart = cart.rows[0];
    }

    const cartItem = await getCartItemByProductId(product_id, cart.id);

    if (!cartItem.rows.length) {
      const cartItems = await addCartItems({
        product_id,
        quantity,
        cart_id: cart.id,
      });
      return cartItems;
    } else {
      const item = await updateCartItemByCartId(quantity, product_id, cart.id);

      return item;
    }
  } catch (err) {
    throw err;
  }
}

export async function asyncremovefromcart() {}
