import {z} from "zod"

export const emailSchema = z.string().email("Invalid email address").max(100, "Email must be less than 100 characters")

export const passwordSchema = z.string().min(8, "Password must be at least 8 characters").max(100, "Password is too long")

export const nameSchema = z.string().min(2, "Name must be at least 2 characters").max(150, "Name must be less than 150 characters")

export const loginSchema = z.object({
	email: z.string().email("Invalid email address"),
	password: z.string().min(1, "Password is required"),
})

export const signUpSchema = z.object({
	name: nameSchema,
	email: emailSchema,
	password: passwordSchema,
})

export const registerFormSchema = z.object({
	firstName: z.string().min(1, "First name is required").max(50, "First name is too long"),
	lastName: z.string().min(1, "Last name is required").max(50, "Last name is too long"),
	email: emailSchema,
	password: passwordSchema,
	termsAccepted: z.boolean().refine((val) => val === true, {
		message: "You must agree to the Terms of Service and Privacy Policy",
	}),
})
