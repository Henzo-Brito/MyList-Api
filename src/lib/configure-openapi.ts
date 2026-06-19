import { Scalar } from "@scalar/hono-api-reference";
import type { AppType } from "@/types/app";

export function configureOpenApi(app: AppType) {
	app.doc("/doc", {
		info: {
			title: "Api-Test",
			version: "1.0.0",
			description: "",
			license: {
				name: "MIT",
			},
		},
		openapi: "",
	});

	app.get(
		"/scalar",
		Scalar({
			url: "/doc",
			layout: "classic",
			theme: "kepler",
		}),
	);
}
