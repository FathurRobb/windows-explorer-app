import { db } from "../../db";
import { folders } from "../../db/schema";
import { eq, isNull } from "drizzle-orm";
import type { CreateFolderDto, UpdateFolderDto } from "./folder.types";

export class FolderRepository {
  findRoot() {
    return db.select().from(folders).where(isNull(folders.parentId));
  }

  findByParentId(parentId: number) {
    return db.select().from(folders).where(eq(folders.parentId, parentId));
  }

  create(data: CreateFolderDto) {
    return db.insert(folders).values(data).returning();
  }

  update(id: number, data: UpdateFolderDto) {
    return db.update(folders).set(data).where(eq(folders.id, id)).returning();
  }

  delete(id: number) {
    return db.delete(folders).where(eq(folders.id, id));
  }
}
