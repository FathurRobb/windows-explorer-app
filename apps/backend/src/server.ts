import { Elysia } from "elysia";
import { errorResponse } from "./utils/response";
import { folderRoutes } from "./modules/folder/folder.controller";
import { fileRoutes } from "./modules/file/file.controller";

const app = new Elysia()
  .onError(({ code, error }) => {
    if (code === "VALIDATION") {
      return errorResponse("Invalid request", error.all);
    }

    if (error instanceof Error) {
      return errorResponse(error.message);
    }

    return errorResponse(String(error));
  })
  .use(folderRoutes)
  .use(fileRoutes)
  .listen(3000);

console.log("🚀 running");
