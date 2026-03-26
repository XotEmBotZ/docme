import {betterAuth} from "better-auth"
import {drizzleAdapter} from "better-auth/adapters/drizzle"
import {nextCookies} from "better-auth/next-js"
import {admin, magicLink, multiSession} from "better-auth/plugins"
import {db} from "@/dal/db"
import * as usersSchema from "@/db/schema/users"
import * as authSchema from "@/db/schema/auth"
import {APIError} from "better-auth/api"
import {signUpSchema, loginSchema} from "./validations"

export const auth = betterAuth({
	database: drizzleAdapter(db, {
		provider: "pg",
		schema: {...usersSchema, ...authSchema},
	}),
	baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000/",
	emailAndPassword: {enabled: true},
	socialProviders: {
		google: {
			clientId: process.env.GOOGLE_CLIENT_ID!,
			clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
		},
	},
	plugins: [
		nextCookies(),
		admin(),
		magicLink({
			sendMagicLink: async ({email, token, url}, request) => {
				// TODO: Implement actual email sending logic here
				console.log(`Sending magic link to ${email}: ${url}`)
			},
		}),
		multiSession(),
	],
	advanced: {
		database: {
			generateId: () => crypto.randomUUID(),
		},
	},
	user: {
		modelName: "users",
	},
	hooks: {
		before: async (ctx: any) => {
			if (ctx.path?.startsWith("/sign-up/email")) {
				const body = (ctx.body || {}) as Record<string, unknown>
				const result = signUpSchema.safeParse(body)
				if (!result.success) {
					throw new APIError("BAD_REQUEST", {
						message: result.error.issues.map((i) => i.message).join("; "),
					})
				}
			}
			if (ctx.path?.startsWith("/sign-in/email")) {
				const body = (ctx.body || {}) as Record<string, unknown>
				const result = loginSchema.safeParse(body)
				if (!result.success) {
					throw new APIError("BAD_REQUEST", {
						message: result.error.issues.map((i) => i.message).join("; "),
					})
				}
			}
		},
	},
})
