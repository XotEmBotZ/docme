import {pgTable, varchar, text, pgEnum, timestamp} from "drizzle-orm/pg-core"
import {idMixin, timeStampMixin} from "./utils"

export const userRoleEnum = pgEnum("user_role", ["ADMIN", "USER"])

export const users = pgTable("users", {
	id: idMixin().primaryKey(),
	name: varchar({length: 150}).notNull(),
	email: varchar({length: 100}).notNull().unique(),
	passwordHash: text().notNull(),
	image: varchar({length: 250}),
	globalRole: userRoleEnum().default("USER").notNull(),
	sessionsInvalidBefore: timestamp(),
	...timeStampMixin,
})
