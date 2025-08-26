import { z } from "zod";

export const WaitlistSchema = z.object({
  email: z
    .string()
    .min(1, { message: "Email Tidak Boleh Kosong" })
    .email({ message: "Format Email Tidak Valid." }),
  terms: z.boolean().refine((v) => v === true, {
    message: "Anda Harus Menyetujui Syarat Dan Ketentuan.",
  }),
});

export type WaitlistFormValues = z.infer<typeof WaitlistSchema>;
