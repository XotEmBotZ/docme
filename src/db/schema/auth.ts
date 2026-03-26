import {relations} from "drizzle-orm"
import {pgTable, text, timestamp, index, uuid} from "drizzle-orm/pg-core"
import {users} from "./users"
import {createInsertSchema, createSelectSchema, createUpdateSchema} from "drizzle-zod"
import {z} from "zod"
import {idMixin, insertOmit, timeStampMixin, timeStampMixinOmit} from "./utils"

export const session = pgTable(
	"session",
	{
		id: idMixin().primaryKey(),
		expiresAt: timestamp("expires_at").notNull(),
		token: text("token").notNull().unique(),
		ipAddress: text("ip_address"),
		userAgent: text("user_agent"),
		userId: uuid("user_id")
			.notNull()
			.references(() => users.id, {onDelete: "cascade"}),
		...timeStampMixin,
	},
	(table) => [index("session_userId_idx").on(table.userId)],
)

export const account = pgTable(
	"account",
	{
		id: idMixin().primaryKey(),
		accountId: text("account_id").notNull(),
		providerId: text("provider_id").notNull(),
		userId: uuid("user_id")
			.notNull()
			.references(() => users.id, {onDelete: "cascade"}),
		accessToken: text("access_token"),
		refreshToken: text("refresh_token"),
		idToken: text("id_token"),
		accessTokenExpiresAt: timestamp("access_token_expires_at"),
		refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
		scope: text("scope"),
		password: text("password"),
		...timeStampMixin,
	},
	(table) => [index("account_userId_idx").on(table.userId)],
)

export const verification = pgTable(
	"verification",
	{
		id: idMixin().primaryKey(),
		identifier: text("identifier").notNull(),
		value: text("value").notNull(),
		expiresAt: timestamp("expires_at").notNull(),
		...timeStampMixin,
	},
	(table) => [index("verification_identifier_idx").on(table.identifier)],
)

export const userRelations = relations(users, ({many}) => ({
	sessions: many(session),
	accounts: many(account),
}))

export const sessionRelations = relations(session, ({one}) => ({
	user: one(users, {
		fields: [session.userId],
		references: [users.id],
	}),
}))

export const accountRelations = relations(account, ({one}) => ({
	user: one(users, {
		fields: [account.userId],
		references: [users.id],
	}),
}))

export const SessionSchema = {
	insert: createInsertSchema(session).omit(insertOmit),
	update: createUpdateSchema(session).omit(timeStampMixinOmit),
	select: createSelectSchema(session),
}
export type Session = {[K in keyof typeof SessionSchema]: z.infer<(typeof SessionSchema)[K]>}

export const AccountSchema = {
	insert: createInsertSchema(account).omit(insertOmit),
	update: createUpdateSchema(account).omit(timeStampMixinOmit),
	select: createSelectSchema(account),
}
export type Account = {[K in keyof typeof AccountSchema]: z.infer<(typeof AccountSchema)[K]>}

export const VerificationSchema = {
	insert: createInsertSchema(verification).omit(insertOmit),
	update: createUpdateSchema(verification).omit(timeStampMixinOmit),
	select: createSelectSchema(verification),
}
export type Verification = {[K in keyof typeof VerificationSchema]: z.infer<(typeof VerificationSchema)[K]>}
