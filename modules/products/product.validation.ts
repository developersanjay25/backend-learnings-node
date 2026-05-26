import Zod from "zod";

const productValidationSchema = Zod.object({
  name: Zod.string(),
  description: Zod.string(),
  price: Zod.number(),
  stock: Zod.number(),
});

export { productValidationSchema };
