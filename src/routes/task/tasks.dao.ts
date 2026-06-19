import type z from "zod";
import { db } from "@/db";
import { type createTaskSchema, taskTable } from "@/db/schemas/schema";

export async function getAllTasks() {
	const tasks = await db.query.taskTable.findMany();
	return tasks;
}

type Task = z.infer<typeof createTaskSchema>;

export async function createNewTask(task: Task) {
	const [created] = await db.insert(taskTable).values(task).returning();

	return created;
}
