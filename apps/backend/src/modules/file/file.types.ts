export interface File {
  id: number;
  name: string;
  folderId: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateFileDto {
  name: string;
  folderId: number;
}

export interface UpdateFileDto {
  name?: string;
}

export interface FileResponse {
  id: number;
  name: string;
  folderId: number;
  createdAt: string;
  updatedAt: string;
}
