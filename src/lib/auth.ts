import {betterAuth} from "better-auth"
import {drizzleAdapter} from "better-auth/adapters/drizzle"
import {nextCookies} from "better-auth/next-js"
import {admin, magicLink, multiSession} from "better-auth/plugins"
import {db} from "@/dal/db"
import * as usersSchema from "@/db/schema/users"
import * as authSchema from "@/db/schema/auth"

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
})
