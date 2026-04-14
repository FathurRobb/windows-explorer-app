import { Elysia, t } from "elysia";
import { FileService } from "./file.service";
import { successResponse } from "../../utils/response";

const service = new FileService();

export const fileRoutes = new Elysia({ prefix: "/api/v1" })
  .get("/folders/:id/files", async ({ params }) => {
    const data = await service.getByFolder(Number(params.id));
    return successResponse(data, "File fetched successfully");
  })
  .post(
    "/files",
    async ({ body }) => {
      const data = service.create(body);

      return successResponse(data, "File created successfully");
    },
    {
      body: t.Object({
        name: t.String(),
        folderId: t.Number(),
      }),
    },
  )
  .patch(
    "/files/:id",
    async ({ params, body }) => {
      const data = await service.update(Number(params.id), body);
      return successResponse(data, "File updated successfully");
    },
    {
      body: t.Object({
        name: t.Optional(t.String()),
      }),
    },
  )
  .delete("/files/:id", async ({ params }) => {
    await service.delete(Number(params.id));
    return successResponse(null, "File deleted successfully");
  });
