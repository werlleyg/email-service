import { z } from "zod";

const sendEmailSchema = z.object({
  to: z.email("Invalid email"),
  message: z.string().min(1, "Message cannot be empty"),
  subject: z.string().min(1, "Subject cannot be empty"),
});

export { sendEmailSchema };
