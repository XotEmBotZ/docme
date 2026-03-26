import {pgTable, varchar, text, pgEnum, timestamp, boolean} from "drizzle-orm/pg-core"
import {idMixin, insertOmit, timeStampMixin, timeStampMixinOmit} from "./utils"
import {createInsertSchema, createSelectSchema, createUpdateSchema} from "drizzle-zod"
import {z} from "zod"

export const userRoleEnum = pgEnum("user_role", ["admin", "user"])

export const users = pgTable("users", {
	id: idMixin().primaryKey(),
	name: varchar({length: 150}).notNull(),
	email: varchar({length: 100}).notNull().unique(),
	emailVerified: boolean().default(true).notNull(),
	image: varchar({length: 250}),
	role: userRoleEnum().default("user").notNull(),
	banned: boolean().default(false),
	banReason: text(),
	banExpires: timestamp(),
	sessionsInvalidBefore: timestamp(),
	...timeStampMixin,
})

export const Users = {
	insert: createInsertSchema(users).omit(insertOmit),
	update: createUpdateSchema(users).omit(timeStampMixinOmit),
	select: createSelectSchema(users),
}

export type Users = {[K in keyof typeof Users]: z.infer<(typeof Users)[K]>}
