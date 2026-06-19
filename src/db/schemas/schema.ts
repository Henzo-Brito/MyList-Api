import { sql } from "drizzle-orm";
import {
	boolean,
	integer,
	pgTable,
	timestamp,
	varchar,
} from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const taskTable = pgTable("tb_tasks", {
	id: integer().primaryKey().generatedByDefaultAsIdentity(),
	name: varchar({ length: 255 }).notNull(),
	done: boolean().notNull().default(false),
	createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
	updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
});

export const selectTasksSchema = createSelectSchema(taskTable).omit({
    updatedAt: true,
});

export const createTaskSchema = createInsertSchema(taskTable).omit({
	id: true,
	createdAt: true,
	updatedAt: true,
});
