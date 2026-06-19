import { env } from "@/env";
import { createApp } from "@/lib/create-app";
import { configureOpenApi } from "./lib/configure-openapi";
import { apiRoute } from "./routes/api";

const app = createApp();

configureOpenApi(app);

app.route("/api", apiRoute)

export default {
	port: env.PORT,
	fetch: app.fetch,
};
