export interface Folder {
  id: number;
  name: string;
  parentId: number | null;
  createdAt: string;
  updatedAt: string;
  children?: Folder[];
  loaded?: boolean;
}
