import { z } from "zod";

export const rsvpSchema = z
  .object({
    name: z.string().trim().min(2, "Please enter your full name").max(120),
    phone: z
      .string()
      .trim()
      .min(7, "Please enter a valid phone number")
      .max(20)
      .regex(/^[0-9+\-\s()]+$/, "Please use digits, spaces, + or - only"),
    attending: z.enum(["yes", "no"]),
    adults: z.coerce.number().int().min(0).max(20),
    children: z.coerce.number().int().min(0).max(20),
    guestNames: z.array(z.string().trim().max(120)).max(20).default([]),
    message: z.string().trim().max(500).optional().default(""),
    // honeypot — real guests never fill this in
    company: z.string().max(0, "").optional().default(""),
  })
  .refine((data) => data.attending === "no" || data.adults + data.children >= 1, {
    message: "Please add at least one guest",
    path: ["adults"],
  });

export type RSVPInput = z.infer<typeof rsvpSchema>;

export const rsvpClientSchema = rsvpSchema;
