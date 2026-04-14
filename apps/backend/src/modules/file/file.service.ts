import type { InferSelectModel } from "drizzle-orm";
import { files } from "../../db/schema";
import { FileRepository } from "./file.repository";
import type { CreateFileDto, UpdateFileDto, FileResponse } from "./file.types";

type File = InferSelectModel<typeof files>;

export class FileService {
  constructor(private repo = new FileRepository()) {}

  async getByFolder(folderId: number) {
    const data = await this.repo.findByFolderId(folderId);
    return data.map(this.toResponse);
  }

  async create(data: CreateFileDto) {
    return this.repo.create(data);
  }

  async update(id: number, data: UpdateFileDto) {
    return this.repo.update(id, data);
  }

  async delete(id: number) {
    return this.repo.delete(id);
  }

  private toResponse(file: File): FileResponse {
    return {
      id: file.id,
      name: file.name,
      folderId: file.folderId,
      createdAt: file.createdAt.toISOString(),
      updatedAt: file.updatedAt.toISOString(),
    };
  }
}
