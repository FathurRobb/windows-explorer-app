import type { ApiResponse } from "../types/api";
import type { Folder } from "../types/folder";
import type { File } from "../types/file";

const BASE_URL = "/api/v1";

export function getRootFolders() {
  return fetcher<Folder[]>(`${BASE_URL}/folders/root`);
}

export function getChildren(id: number) {
  return fetcher<Folder[]>(`${BASE_URL}/folders/${id}/children`);
}

export async function getFiles(id: number) {
  return fetcher<File[]>(`${BASE_URL}/folders/${id}/files`);
}

export async function createFolder(data: {
  name: string;
  parentId: number | null;
}): Promise<ApiResponse<Folder>> {
  const res = await fetch(`${BASE_URL}/folders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function updateFolder(
  id: number,
  data: { name?: string },
): Promise<ApiResponse<Folder>> {
  const res = await fetch(`${BASE_URL}/folders/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function deleteFolder(id: number): Promise<ApiResponse<null>> {
  const res = await fetch(`${BASE_URL}/folders/${id}`, {
    method: "DELETE",
  });

  return res.json();
}

export async function createFile(data: { name: string; folderId: number }) {
  const res = await fetch(`${BASE_URL}/files`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function updateFile(id: number, data: { name?: string }) {
  const res = await fetch(`${BASE_URL}/files/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function deleteFile(id: number) {
  const res = await fetch(`${BASE_URL}/files/${id}`, {
    method: "DELETE",
  });

  return res.json();
}

async function fetcher<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error("Network error");
  }

  return (await res.json()) as ApiResponse<T>;
}
