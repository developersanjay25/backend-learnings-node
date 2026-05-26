import { TABLE_NAMES } from "../../../constants";
import { pool } from "../../../database/connection";

export async function findUser({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const tablename = TABLE_NAMES.USERS;
  return await pool.query(`SELECT * FROM ${tablename} WHERE email = $1`, [
    email,
  ]);
}
