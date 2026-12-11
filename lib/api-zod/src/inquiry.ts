import * as zod from "zod";

function stripControlChars(value: string): string {
  return value.replace(/[\r\n\t\0]+/g, " ").trim();
}

export const InquirySubmissionSchema = zod.object({
  name: zod
    .string()
    .transform(stripControlChars)
    .refine((v) => v.length >= 2 && v.length <= 100, {
      message: "Name must be between 2 and 100 characters.",
    }),
  phone: zod
    .string()
    .transform(stripControlChars)
    .refine((v) => /^[+\d\s().-]{7,30}$/.test(v), {
      message: "Please provide a valid telephone or WhatsApp number.",
    }),
  email: zod
    .string()
    .transform(stripControlChars)
    .pipe(zod.string().email("Please provide a valid email address.").max(120)),
  businessType: zod
    .string()
    .transform(stripControlChars)
    .refine((v) => v.length >= 2 && v.length <= 80, {
      message: "Please select a valid business structure.",
    }),
  monthlyTransactions: zod
    .string()
    .transform(stripControlChars)
    .refine((v) => v.length >= 2 && v.length <= 60, {
      message: "Please select estimated monthly transactions.",
    }),
  message: zod
    .string()
    .transform((v) => v.replace(/\0/g, "").trim())
    .refine((v) => v.length >= 5 && v.length <= 1500, {
      message: "Message must be between 5 and 1500 characters.",
    }),
  language: zod.enum(["en", "ar"]).default("en"),
  sourcePage: zod
    .string()
    .transform(stripControlChars)
    .refine((v) => v.startsWith("/") && v.length <= 200, {
      message: "Invalid source page path.",
    })
    .default("/"),
  website: zod.string().max(200).optional().default(""),
});

export type InquirySubmission = zod.infer<typeof InquirySubmissionSchema>;
