import {pgTable, varchar, uuid, pgEnum, primaryKey, boolean} from "drizzle-orm/pg-core"
import {idMixin, timeStampMixin} from "./utils"
import {users} from "./users"
import {packages} from "./knowledge"

export const workspaces = pgTable("workspaces", {
	id: idMixin().primaryKey(),
	name: varchar({length: 150}).notNull(),
	ownerId: uuid()
		.notNull()
		.references(() => users.id, {onDelete: "cascade"}),
	...timeStampMixin,
})

export const memberRoleEnum = pgEnum("workspace_role", ["MODERATOR", "PARTICIPANT"])

export const workspaceMembers = pgTable(
	"workspace_members",
	{
		workspaceId: uuid()
			.notNull()
			.references(() => workspaces.id, {onDelete: "cascade"}),
		userId: uuid()
			.notNull()
			.references(() => users.id, {onDelete: "cascade"}),
		memberRole: memberRoleEnum().notNull(),
		...timeStampMixin,
	},
	table => {
		return [primaryKey({columns: [table.userId, table.workspaceId]})]
	},
)

export const workspaceAccessRules = pgTable("workspace_access_rules", {
	id: idMixin().primaryKey(),
	workspaceId: uuid()
		.notNull()
		.references(() => workspaces.id, {onDelete: "cascade"}),
	packageId: uuid()
		.notNull()
		.references(() => packages.id, {onDelete: "cascade"}),
	isEnabled: boolean().default(true).notNull(),
	...timeStampMixin,
})
