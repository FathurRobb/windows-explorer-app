import { ref, computed } from "vue";
import {
  getRootFolders,
  getChildren,
  getFiles,
  createFolder,
  updateFolder,
  deleteFolder,
  createFile,
  updateFile,
  deleteFile,
} from "../services/api";
import type { Folder } from "../types/folder";
import type { File } from "../types/file";

const folders = ref<Folder[]>([]);
const selectedFolderId = ref<number | null>(null);
const files = ref<File[]>([]);
const selectedChildren = ref<Folder[]>([]);
const breadcrumb = ref<Folder[]>([]);
const searchQuery = ref("");
const loadingFolderId = ref<number | null>(null);
const loadingFiles = ref(false);

export function useFolder() {
  async function loadRoot() {
    const res = await getRootFolders();
    folders.value = res.data;
  }

  async function loadChildren(folder: Folder) {
    if (folder.loaded) return;

    loadingFolderId.value = folder.id;

    try {
      const res = await getChildren(folder.id);
      folder.children = res.data;
      folder.loaded = true;
    } finally {
      loadingFolderId.value = null;
    }
  }

  async function selectFolder(folder: Folder) {
    selectedFolderId.value = folder.id;

    loadingFiles.value = true;

    try {
      if (folder.children) {
        selectedChildren.value = folder.children;
      } else {
        const res = await getChildren(folder.id);
        selectedChildren.value = res.data;
      }

      const fileRes = await getFiles(folder.id);
      files.value = fileRes.data;
      buildBreadcrumb(folder);
    } finally {
      loadingFiles.value = false;
    }
  }

  async function addFolder(name: string, parentId: number | null) {
    const res = await createFolder({ name, parentId });

    if (!res.success) throw new Error(res.message);

    if (parentId === null) {
      loadRoot();
    } else {
      const parent = findFolderById(folders.value, parentId);
      if (parent) {
        if (!parent.children) parent.children = [];
        loadRoot();
      }
    }
  }

  async function renameFolder(id: number, name: string) {
    const res = await updateFolder(id, { name });

    if (!res.success) throw new Error(res.message);

    const updated = res.data;

    const folder = findFolderById(folders.value, id);
    if (folder) folder.name = updated.name;
  }

  async function removeFolder(id: number) {
    await deleteFolder(id);
    removeFolderById(folders.value, id);
  }

  function findFolderById(list: Folder[], id: number): Folder | null {
    for (const item of list) {
      if (item.id === id) return item;
      if (item.children) {
        const found = findFolderById(item.children, id);
        if (found) return found;
      }
    }
    return null;
  }

  function removeFolderById(list: Folder[], id: number): boolean {
    const index = list.findIndex((f) => f.id === id);

    if (index !== -1) {
      list.splice(index, 1);
      return true;
    }

    for (const item of list) {
      if (item.children) {
        const removed = removeFolderById(item.children, id);
        if (removed) return true;
      }
    }

    return false;
  }

  async function addFile(name: string) {
    if (!selectedFolderId.value) return;

    const res = await createFile({
      name,
      folderId: selectedFolderId.value,
    });

    const fileRes = await getFiles(selectedFolderId.value);
    files.value = fileRes.data;
  }

  async function renameFile(id: number, name: string) {
    const res = await updateFile(id, { name });

    const file = files.value.find((f) => f.id === id);
    if (file) file.name = res.data.name;
  }

  async function removeFile(id: number) {
    await deleteFile(id);
    files.value = files.value.filter((f) => f.id !== id);
  }

  function buildBreadcrumb(folder: Folder) {
    const path: Folder[] = [];

    let current: Folder | null = folder;

    while (current) {
      path.unshift(current);
      current = findParent(folders.value, current.parentId);
    }

    breadcrumb.value = path;
  }

  function findParent(list: Folder[], parentId: number | null): Folder | null {
    if (!parentId) return null;

    for (const item of list) {
      if (item.id === parentId) return item;

      if (item.children) {
        const found = findParent(item.children, parentId);
        if (found) return found;
      }
    }

    return null;
  }

  const filteredFolders = computed(() => {
    if (!searchQuery.value) return folders.value;

    function filterTree(list: Folder[]): Folder[] {
      const result: Folder[] = [];

      for (const folder of list) {
        const match = folder.name
          .toLowerCase()
          .includes(searchQuery.value.toLowerCase());

        let children: Folder[] = [];

        if (folder.children) {
          children = filterTree(folder.children);
        }

        if (match || children.length > 0) {
          result.push({
            ...folder,
            children,
            loaded: true,
          });
        }
      }

      return result;
    }

    return filterTree(folders.value);
  });

  return {
    folders,
    files,
    selectedChildren,
    selectedFolderId,
    breadcrumb,
    searchQuery,
    filteredFolders,
    loadingFiles,
    loadingFolderId,
    loadRoot,
    loadChildren,
    selectFolder,
    addFolder,
    renameFolder,
    removeFolder,
    addFile,
    renameFile,
    removeFile,
  };
}
