import { z } from "zod"

export const registerschema = z
  .object({
    name: z
      .string()
      .nonempty("this field can not be empty")
      .min(2, "min length is 2 characters")
      .max(15, "max length is 15 characters"),

    email: z
      .string()
      .nonempty("this field can not be empty")
      .email("invalid email"),

    password: z
      .string()
      .min(6, "at least 6 characters")
      .nonempty("this field can not be empty"),

    rePassword: z.string().nonempty("this field can not be empty"),

    phone: z
      .string()
      .regex(/^01[0125][0-9]{8}$/, "must be egyptian number"),
  })
  .refine((obj) => obj.password === obj.rePassword, {
    message: "password and repassword not matched",
    path: ["rePassword"],
  })

export type registerschemaType = z.infer<typeof registerschema>
