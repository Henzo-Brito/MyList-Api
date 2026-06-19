import * as HttpStatusCode from "stoker/http-status-codes";
import type { RouteHandling } from "@/types/app";
import type { CreatTaskType, GetAllTasksType } from "./task.route";
import { createNewTask, getAllTasks } from "./tasks.dao";

export const getlist: RouteHandling<GetAllTasksType> = async (c) => {
	try {
		const tasks = await getAllTasks();

		if (tasks.length > 0) {
			return c.json(tasks, HttpStatusCode.OK);
		}

		c.var.logger.error("Task Não encontrado");
		return c.json({ message: "Task Not Found" }, HttpStatusCode.NOT_FOUND);

	} catch (e) {
		c.var.logger.error({ e }, "Erro ao buscar tarefas");

		return c.json(
			{ message: "Internal Server Error" },
			HttpStatusCode.INTERNAL_SERVER_ERROR,
		);
	}
};

export const postTask: RouteHandling<CreatTaskType> = async (c) => {
	const data = await c.req.json();
	try {
		const newTask = await createNewTask(data);

		c.var.logger.info("Usuário Criado com sucesso");

		return c.json(newTask, HttpStatusCode.CREATED);
	} catch (e) {
		c.var.logger.error({ e }, "Erro ao criar usuário");

		return c.json(
			{ message: "Internal Server Error" },
			HttpStatusCode.INTERNAL_SERVER_ERROR,
		);
	}
};
