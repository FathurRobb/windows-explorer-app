<script setup lang="ts">
import { onMounted } from "vue";
import FolderNode from "./FolderNode.vue";
import { useFolder } from "../composables/useFolder";

const store = useFolder();

onMounted(() => {
  store.loadRoot();
});

async function createRootFolder() {
  const name = window.prompt("Folder name");
  if (name) {
    try {
      await store.addFolder(name, null);
    } catch (error) {
      alert("Failed to create folder: " + (error as Error).message);
    }
  }
}
</script>

<template>
  <div>
    <input
      v-model="store.searchQuery.value"
      placeholder="Search folder..."
      style="width: 100%; margin-bottom: 10px"
    />

    <button @click="createRootFolder">➕ New Folder</button>

    <FolderNode
      v-for="folder in store.filteredFolders.value"
      :key="folder.id"
      :folder="folder"
    />
  </div>
</template>
