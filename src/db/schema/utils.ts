import {timestamp, uuid} from "drizzle-orm/pg-core"
export const timeStampMixin = {
	createdAt: timestamp({withTimezone: true}).defaultNow().notNull(),
	updatedAt: timestamp({withTimezone: true})
		.defaultNow()
		.notNull()
		.$onUpdate(() => new Date()),
}

export const idMixin = () => uuid().defaultRandom().notNull()
