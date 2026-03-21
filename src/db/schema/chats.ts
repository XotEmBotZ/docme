import {pgEnum, pgTable, text, uuid} from "drizzle-orm/pg-core"
import {idMixin, insertOmit, timeStampMixin, timeStampMixinOmit} from "./utils"
import {users} from "./users"
import {workspaces} from "./workspaces"
import {createSelectSchema, createUpdateSchema, createInsertSchema} from "drizzle-zod"
import * as z from "zod"

export const chatSessions = pgTable("chat_sessions", {
	id: idMixin().primaryKey(),
	userId: uuid()
		.notNull()
		.references(() => users.id, {onDelete: "cascade"}),
	workspaceId: uuid().references(() => workspaces.id, {onDelete: "cascade"}),
	title: text().notNull(),
	...timeStampMixin,
})
export const ChatSessions = {
	insert: createInsertSchema(chatSessions).omit(insertOmit),
	update: createUpdateSchema(chatSessions).omit(timeStampMixinOmit),
	select: createSelectSchema(chatSessions),
}
export type ChatSessions = {[K in keyof typeof ChatSessions]: z.infer<(typeof ChatSessions)[K]>}

export const chatMessageStatusEnum = pgEnum("chat_message_status", ["PENDING", "COMPLETED", "FAILED"])

export const chatMessages = pgTable("chat_messages", {
	id: idMixin().primaryKey(),
	sessionId: uuid()
		.notNull()
		.references(() => chatSessions.id, {onDelete: "cascade"}),
	request: text().notNull(),
	response: text().notNull(),
	selectedPackages: uuid().array(),
	status: chatMessageStatusEnum().notNull(),
	...timeStampMixin,
})
export const ChatMessages = {
	insert: createInsertSchema(chatMessages).omit(insertOmit),
	update: createUpdateSchema(chatMessages).omit(timeStampMixinOmit),
	select: createSelectSchema(chatMessages),
}
export type ChatMessages = {[K in keyof typeof ChatMessages]: z.infer<(typeof ChatMessages)[K]>}
