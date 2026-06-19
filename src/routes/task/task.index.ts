import { createRouter } from "@/lib/create-app";
import * as handlers from "./task.handlers";
import * as route from "./task.route";

const taskRoute = createRouter();

taskRoute.openapi(route.getlist, handlers.getlist);
taskRoute.openapi(route.createTask, handlers.postTask);

export default taskRoute;