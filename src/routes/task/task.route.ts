import { createRoute } from "@hono/zod-openapi";
import * as HttpStatusCode from "stoker/http-status-codes";
import { jsonContent, jsonContentRequired } from "stoker/openapi/helpers";
import { createMessageObjectSchema } from "stoker/openapi/schemas";
import z from "zod";
import { createTaskSchema, selectTasksSchema } from "@/db/schemas/schema";

const tags = ["Tasks"];

export const getlist = createRoute({
	method: "get",
	path: "/",
	responses: {
		[HttpStatusCode.OK]: jsonContent(
			z.array(selectTasksSchema),
			"Retorna todos as tasks",
		),[HttpStatusCode.NOT_FOUND]: jsonContent(
			createMessageObjectSchema("Task Not Found"),
			"Task Não encontrado",
		),
		[HttpStatusCode.INTERNAL_SERVER_ERROR]: jsonContent(
			createMessageObjectSchema("Internal Server Error"),
			"Erro interno do servidor",
		),
	},
	tags,
});

export const createTask = createRoute({
	method: "post",
	path: "/",
	request:{
		body: jsonContentRequired(
			createTaskSchema,
			"Dados da Task"
		)
	},
	responses: {
		[HttpStatusCode.CREATED]: jsonContent(
			createTaskSchema,
			"Retorna O usuário, caso seja criado",
		),
		[HttpStatusCode.INTERNAL_SERVER_ERROR]: jsonContent(
			createMessageObjectSchema("Internal Server Error"),
			"Erro interno do servidor",
		),
	},
	tags,
});

export type GetAllTasksType = typeof getlist;
export type CreatTaskType = typeof createTask;
