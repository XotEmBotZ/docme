import {boolean, pgTable, varchar} from "drizzle-orm/pg-core"
import {idMixin, timeStampMixin} from "./utils"

export const packages = pgTable("packages", {
	id: idMixin().primaryKey(),
	name: varchar({length: 50}).notNull(),
	version: varchar({length: 20}).notNull(),
	isGlobalDefault: boolean().default(false).notNull(),
	...timeStampMixin,
})
