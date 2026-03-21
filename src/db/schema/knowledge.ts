import {boolean, pgTable, varchar} from "drizzle-orm/pg-core"
import {idMixin, insertOmit, timeStampMixin, timeStampMixinOmit} from "./utils"
import {createInsertSchema, createSelectSchema, createUpdateSchema} from "drizzle-zod"
import z from "zod"

export const packages = pgTable("packages", {
	id: idMixin().primaryKey(),
	name: varchar({length: 50}).notNull(),
	version: varchar({length: 20}).notNull(),
	isGlobalDefault: boolean().default(false).notNull(),
	...timeStampMixin,
})
export const Packages = {
	insert: createInsertSchema(packages).omit(insertOmit),
	update: createUpdateSchema(packages).omit(timeStampMixinOmit),
	select: createSelectSchema(packages),
}
export type Packages = {[K in keyof typeof Packages]: z.infer<(typeof Packages)[K]>}
