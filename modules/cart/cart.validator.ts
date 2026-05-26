import Zod from "zod";

const addtocartValidationSchema = Zod.object({
  product_id: Zod.number(),
  quantity: Zod.number(),
});

export { addtocartValidationSchema };
