import { Elysia, t } from "elysia";
import { FolderService } from "./folder.service";
import { successResponse } from "../../utils/response";

const service = new FolderService();

export const folderRoutes = new Elysia({ prefix: "/api/v1" })
  .get("/folders/root", async () => {
    const data = await service.getRoot();
    return successResponse(data, "Folders fetched successfully");
  })
  .get("/folders/:id/children", async ({ params }) => {
    const data = await service.getChildren(Number(params.id));
    return successResponse(data, "Folder fetched successfully");
  })
  .post(
    "/folders",
    async ({ body }) => {
      const data = await service.create({
        ...body,
        parentId: body.parentId ?? null,
      });

      return successResponse(data, "Folder created successfully");
    },
    {
      body: t.Object({
        name: t.String(),
        parentId: t.Optional(t.Nullable(t.Number())),
      }),
    },
  )
  .patch(
    "/folders/:id",
    async ({ params, body }) => {
      const data = await service.update(Number(params.id), body);
      return successResponse(data, "Folder updated successfully");
    },
    {
      body: t.Object({
        name: t.Optional(t.String()),
      }),
    },
  )
  .delete("/folders/:id", async ({ params }) => {
    await service.delete(Number(params.id));
    return successResponse(null, "Folder deleted successfully");
  });
