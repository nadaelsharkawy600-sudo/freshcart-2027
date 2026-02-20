
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().nonempty("this field can not be empty").email("invalid email"),
  password: z.string().min(6, "at least 6 characters").nonempty("this field can not be empty"),
});

export type loginSchemaType = z.infer<typeof loginSchema>;