import zod from "zod";

const loginValidator = zod.object({
  email: zod.string().email(),
  password: zod.string().min(8),
});

export default loginValidator;
