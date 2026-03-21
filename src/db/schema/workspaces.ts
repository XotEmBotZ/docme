import {boolean, pgEnum, pgTable, primaryKey, uuid, varchar} from "drizzle-orm/pg-core"
import {createInsertSchema, createSelectSchema, createUpdateSchema} from "drizzle-zod"
import {z} from "zod"
import {packages} from "./knowledge"
import {users} from "./users"
import {idMixin, insertOmit, timeStampMixin, timeStampMixinOmit} from "./utils"

export const workspaces = pgTable("workspaces", {
	id: idMixin().primaryKey(),
	name: varchar({length: 150}).notNull(),
	ownerId: uuid()
		.notNull()
		.references(() => users.id, {onDelete: "cascade"}),
	...timeStampMixin,
})
export const Workspaces = {
	insert: createInsertSchema(workspaces).omit(insertOmit),
	update: createUpdateSchema(workspaces).omit(timeStampMixinOmit),
	select: createSelectSchema(workspaces),
}
export type Workspaces = {[K in keyof typeof Workspaces]: z.infer<(typeof Workspaces)[K]>}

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
export const WorkspaceMembers = {
	insert: createInsertSchema(workspaceMembers).omit(timeStampMixinOmit),
	update: createUpdateSchema(workspaceMembers).omit(timeStampMixinOmit),
	select: createSelectSchema(workspaceMembers),
}
export type WorkspaceMembers = {[K in keyof typeof WorkspaceMembers]: z.infer<(typeof WorkspaceMembers)[K]>}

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
export const WorkspaceAccessRules = {
	insert: createInsertSchema(workspaceAccessRules).omit(insertOmit),
	update: createUpdateSchema(workspaceAccessRules).omit(timeStampMixinOmit),
	select: createSelectSchema(workspaceAccessRules),
}
export type WorkspaceAccessRules = {[K in keyof typeof WorkspaceAccessRules]: z.infer<(typeof WorkspaceAccessRules)[K]>}
