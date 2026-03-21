import {pgEnum, pgTable, text, uuid} from "drizzle-orm/pg-core"
import {idMixin, timeStampMixin} from "./utils"
import {users} from "./users"
import {workspaces} from "./workspaces"

export const chatSessions = pgTable("chat_sessions", {
	id: idMixin().primaryKey(),
	userId: uuid()
		.notNull()
		.references(() => users.id, {onDelete: "cascade"}),
	workspaceId: uuid().references(() => workspaces.id, {onDelete: "cascade"}),
	title: text().notNull(),
	...timeStampMixin,
})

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
