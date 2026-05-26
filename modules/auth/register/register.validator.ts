import Zod, { email } from "zod";

const registerSchema = Zod.object({
  firstname: Zod.string(),
  lastname: Zod.string(),
  age: Zod.number().nullable(),
  email: Zod.string().email(),
  password: Zod.string().min(8),
});

export { registerSchema };
