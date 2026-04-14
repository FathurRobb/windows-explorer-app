export interface Folder {
  id: number;
  name: string;
  parentId: number | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface FolderNode extends Folder {
  children?: FolderNode[];
}

export interface CreateFolderDto {
  name: string;
  parentId: number | null;
}

export interface UpdateFolderDto {
  name?: string;
}

export interface FolderResponse {
  id: number;
  name: string;
  parentId: number | null;
  createdAt: string;
  updatedAt: string;
}
