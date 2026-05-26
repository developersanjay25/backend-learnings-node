import dotenv from "dotenv";
dotenv.config();
import express from "express";
import loginRouter from "./routes/auth/login";
import productRouter from "./routes/product";
import cartRouter from "./routes/cart";
import { pool } from "./database/connection";

const app = express();

app.use(express.json());
app.use("/auth", loginRouter);
app.use("/product", productRouter);
app.use("/cart", cartRouter);

app.listen(process.env.PORT, () => {
  pool.connect(() => {
    console.log("Connected to the database");
  });
  console.log(`Server is running on port ${process.env.PORT}`);
});
