<script setup lang="ts">
import { ref, watch } from "vue";
import { useFolder } from "../composables/useFolder";
import type { Folder } from "../types/folder";

const { folder } = defineProps<{ folder: Folder }>();

const store = useFolder();
const isOpen = ref(false);

watch(
  () => store.searchQuery.value,
  (q) => {
    if (q) {
      isOpen.value = true;
    }
  },
);

async function toggle() {
  isOpen.value = !isOpen.value;

  if (isOpen.value) {
    await store.loadChildren(folder);
  }

  store.selectFolder(folder);
}

async function editFolder() {
  const newName = prompt("Rename folder:", folder.name);
  if (newName) {
    try {
      await store.renameFolder(folder.id, newName);
    } catch (error) {
      alert("Failed to rename folder: " + (error as Error).message);
    }
  }
}

async function deleteFolder() {
  if (confirm("Delete this folder?")) {
    try {
      await store.removeFolder(folder.id);
    } catch (error) {
      alert("Failed to delete folder: " + (error as Error).message);
    }
  }
}

async function createChild() {
  const name = prompt("Folder name:");
  if (name) {
    try {
      await store.addFolder(name, folder.id);
    } catch (error) {
      alert("Failed to create folder: " + (error as Error).message);
    }
  }
}

function highlight(text: string) {
  if (!store.searchQuery.value) return text;

  const query = store.searchQuery.value;
  const regex = new RegExp(`(${query})`, "gi");

  return text.replace(regex, "<mark>$1</mark>");
}

function isSelected() {
  return store.selectedFolderId.value === folder.id;
}
</script>

<template>
  <div style="margin-left: 10px">
    <div
      class="item"
      :class="{ active: isSelected() }"
      :style="{ paddingLeft: folder.parentId ? '20px' : '6px' }"
    >
      <span class="icon" @click.stop="toggle">
        <span v-if="store.loadingFolderId.value === folder.id"> ⏳ </span>
        <span v-else>
          {{ folder.children?.length ? (isOpen ? "▼" : "▶") : "•" }}
        </span>
      </span>

      <div style="display: flex; gap: 5px; align-items: center">
        <span @click="toggle" v-html="highlight(`📁 ${folder.name}`)"></span>

        <button @click.stop="editFolder">✏️</button>
        <button @click.stop="deleteFolder">🗑</button>
        <button @click.stop="createChild">➕</button>
      </div>
    </div>

    <div v-if="isOpen && folder.children">
      <FolderNode
        v-for="child in folder.children"
        :key="child.id"
        :folder="child"
      />
    </div>
  </div>
</template>
