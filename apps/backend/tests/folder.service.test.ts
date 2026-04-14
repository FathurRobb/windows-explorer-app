import { describe, it, expect, mock } from "bun:test";
import { FolderService } from "../src/modules/folder/folder.service";

describe("FolderService", () => {
  it("should create a folder response", () => {
    const service = new FolderService();
    const mockFolder = {
      id: 1,
      name: "Test Folder",
      parentId: null,
      created_at: new Date(),
      updated_at: new Date(),
    };

    const result = service.toResponse(mockFolder);
    expect(result).toHaveProperty("id", 1);
    expect(result).toHaveProperty("name", "Test Folder");
    expect(result).toHaveProperty("createdAt");
    expect(result).toHaveProperty("updatedAt");
  });
});
