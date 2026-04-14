import type { InferSelectModel } from "drizzle-orm";
import { folders } from "../../db/schema";
import { FolderRepository } from "./folder.repository";
import type {
  CreateFolderDto,
  UpdateFolderDto,
  FolderResponse,
} from "./folder.types";

type Folder = InferSelectModel<typeof folders>;

export class FolderService {
  constructor(private repo = new FolderRepository()) {}

  async getRoot() {
    const data = await this.repo.findRoot();
    return data.map(this.toResponse);
  }

  async getChildren(id: number) {
    const data = await this.repo.findByParentId(id);
    return data.map(this.toResponse);
  }

  async create(data: CreateFolderDto) {
    const result = await this.repo.create({
      ...data,
      parentId: data.parentId ?? null,
    });
    console.log("create result:", result);
    return this.toResponse(result[0]);
  }

  async update(id: number, data: UpdateFolderDto) {
    const result = await this.repo.update(id, data);
    return this.toResponse(result[0]);
  }

  async delete(id: number) {
    return this.repo.delete(id);
  }

  toResponse(folder: Folder): FolderResponse {
    const createdAt = folder.createdAt || (folder as any).created_at;
    const updatedAt = folder.updatedAt || (folder as any).updated_at;
    return {
      id: folder.id,
      name: folder.name,
      parentId: folder.parentId,
      createdAt: createdAt.toISOString(),
      updatedAt: updatedAt.toISOString(),
    };
  }
}
