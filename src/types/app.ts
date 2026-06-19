import type { RouteConfig, RouteHandler } from "@hono/zod-openapi";
import { OpenAPIHono } from "@hono/zod-openapi";
import type { PinoLogger } from "hono-pino";

export interface AppBlinding {
	Variables: {
		logger: PinoLogger;
	};
}

const app = new OpenAPIHono<AppBlinding>();

export type AppType = typeof app;
export type RouteHandling<R extends RouteConfig> = RouteHandler<R, AppBlinding>;
