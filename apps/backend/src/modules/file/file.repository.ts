import { db } from "../../db";
import { files } from "../../db/schema";
import { eq } from "drizzle-orm";
import type { CreateFileDto, UpdateFileDto } from "./file.types";

export class FileRepository {
  findByFolderId(folderId: number) {
    return db.select().from(files).where(eq(files.folderId, folderId));
  }

  create(data: CreateFileDto) {
    return db.insert(files).values(data).returning();
  }

  update(id: number, data: UpdateFileDto) {
    return db.update(files).set(data).where(eq(files.id, id)).returning();
  }

  delete(id: number) {
    return db.delete(files).where(eq(files.id, id));
  }
}
