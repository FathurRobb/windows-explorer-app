<script setup lang="ts">
import { useFolder } from "../composables/useFolder";

const props = defineProps<{ files: any[]; loading?: boolean }>();
const store = useFolder();

function createFile() {
  if (props.loading) {
    alert("Please wait until loading is finished");
    return;
  }
  if (!store.selectedFolderId.value) {
    alert("Select a folder first");
    return;
  }
  const name = prompt("File name:");
  if (name) store.addFile(name);
}

function rename(file: any) {
  const name = prompt("Rename file:", file.name);
  if (name) store.renameFile(file.id, name);
}

function remove(file: any) {
  if (confirm("Delete file?")) {
    store.removeFile(file.id);
  }
}
</script>

<template>
  <div>
    <div style="font-weight: 600; margin-bottom: 10px">Files</div>

    <button @click="createFile">➕ File</button>

    <div v-if="loading">⏳ Loading files...</div>

    <div v-else-if="files.length === 0">No files</div>

    <div v-else>
      <div v-for="file in files" :key="file.id" class="item">
        <span class="icon">📄 </span> {{ file.name }}
        <button @click="rename(file)">✏️</button>
        <button @click="remove(file)">🗑</button>
      </div>
    </div>
  </div>
</template>
