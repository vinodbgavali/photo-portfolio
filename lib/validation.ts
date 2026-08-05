import { z } from "zod";

// Shared between the ContactForm (client) and the /api/contact route (server),
// so validation rules stay in one place.

export const projectTypes = [
  "Photography",
  "Videography",
  "Photo + Video",
  "Wedding",
  "Corporate / Brand",
  "Other",
] as const;

export const budgets = [
  "Under $500",
  "$500 - $1,000",
  "$1,000 - $2,500",
  "$2,500+",
  "Not sure yet",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.email("Please enter a valid email address."),
  message: z.string().trim().min(10, "Please tell us a little more (min 10 characters)."),
  projectType: z.enum(projectTypes, {
    error: "Please select a project type.",
  }),
  location: z.string().trim().optional(),
  preferredDate: z.string().trim().optional(),
  budget: z.enum(budgets).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;