import { z } from "zod";

export const contactSchema = z.object({
  enquiryType: z.string().min(1, "Choose an enquiry type"),
  firstName: z.string().trim().min(1, "Enter your first name"),
  lastName: z.string().trim().min(1, "Enter your last name"),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/, "Enter a valid phone number"),
  email: z.string().trim().pipe(z.email("Enter a valid email address")),
  message: z.string().trim().min(1, "Enter your message"),
});

export type ContactValues = z.infer<typeof contactSchema>;
