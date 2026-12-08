import { z } from "zod";

// removes < and > so tags like <script> cannot be stored
const clean = (text) => text.replace(/[<>]/g, "");

export const studentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Name must be at least 3 characters")
    .max(50, "Name is too long")
    .regex(/[A-Za-z .]/, "Only letters, space and dot allowed")
    .transform(clean),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Enter a valid email"),

  age: z.coerce
    .number({ message: "Age must be a number" })
    .int("Age must be a whole number")
    .min(16, "Minimum age is 16")
    .max(60, "Maximum age is 60"),

  department: z.enum(["CSE", "IT", "ECE", "MECH"], {
  message: "Select a department",
}),
});