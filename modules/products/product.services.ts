import { TABLE_NAMES } from "../../constants";
import { pool } from "../../database/connection";

type Product = {
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  brand: string;
  stock: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export async function asyncAddProduct(product: Product) {
  const tablename = TABLE_NAMES.PRODUCTS;
  return pool.query(
    `INSERT INTO ${tablename} (name, price, description, stock) VALUES ($1, $2, $3, $4) RETURNING *`,
    [product.name, product.price, product.description, product.stock],
  );
}

export async function asyncGetProducts() {
  const tablename = TABLE_NAMES.PRODUCTS;
  return pool.query(`SELECT * FROM ${tablename}`);
}

export async function asyncGetProductById(id: number) {
  const tablename = TABLE_NAMES.PRODUCTS;
  return pool.query(`SELECT * FROM ${tablename} WHERE id = $1`, [id]);
}
