import { OpenAPIHono } from "@hono/zod-openapi";
import { notFound, onError, serveEmojiFavicon } from "stoker/middlewares";
import { logger } from "@/middlewares/logger";
import type { AppBlinding } from "@/types/app";

export function createApp() {
	const app = createRouter();

	app.use(serveEmojiFavicon("⚡"));
	app.use(logger());

	app.onError(onError);
	app.notFound(notFound);

	return app;
}

export function createRouter() {
	const router = new OpenAPIHono<AppBlinding>({ strict: false });
	return router;
}
