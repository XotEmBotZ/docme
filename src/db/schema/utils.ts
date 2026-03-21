import {timestamp, uuid} from "drizzle-orm/pg-core"
export const timeStampMixin = {
	createdAt: timestamp({withTimezone: true}).defaultNow().notNull(),
	updatedAt: timestamp({withTimezone: true})
		.defaultNow()
		.notNull()
		.$onUpdate(() => new Date()),
}
export const timeStampMixinOmit = {createdAt: true, updatedAt: true} as const
export const insertOmit = {id: true, ...timeStampMixinOmit} as const
export const idMixin = () => uuid().defaultRandom().notNull()
