import { TABLE_NAMES } from "../../../constants";
import { pool } from "../../../database/connection";

type registerType = {
  email: string;
  password: string;
  firstname: string;
  lastname: string;
  age?: number;
};
export async function createUser({
  email,
  password,
  firstname,
  lastname,
  age,
}: registerType) {
  const tablename = TABLE_NAMES.USERS;
  try {
    const data = await pool.query(
      `INSERT INTO ${tablename} (firstname, lastname, email, pass, age) 
      VALUES ($1, $2, $3, $4, $5) 
      RETURNING *`,
      [firstname, lastname, email, password.toString(), age],
    );
    return data.rows[0];
  } catch (e) {
    console.log(e);
    throw e;
  }
}
