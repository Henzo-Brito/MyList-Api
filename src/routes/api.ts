import { createRouter } from "@/lib/create-app";
import taskRoute from "@/routes/task/task.index";

const apiRoute = createRouter()

apiRoute.route("/task", taskRoute)

export {apiRoute}