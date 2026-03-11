import { z } from "zod";

// Registration 
export const createUserSchema = z.object({
    body: z.object({
        name: z.string().min(3),
        email: z.string().email(),
        password: z.string().min(6),
    }),
});

// Login
export const loginUserSchema = z.object({
    body: z.object({
        email: z.string().email(),
        password: z.string().min(6),
    }),
});