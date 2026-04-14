<script setup lang="ts">
import { onMounted } from "vue";
import FolderTree from "./components/FolderTree.vue";
import FileList from "./components/FileList.vue";
import { useFolder } from "./composables/useFolder";

const store = useFolder();

onMounted(() => {
  store.loadRoot();
});
</script>

<template>
  <div style="display: flex; height: 100vh">
    <div style="width: 30%; border-right: 1px solid #ccc; padding: 10px">
      <FolderTree />
    </div>

    <div style="flex: 1; padding: 10px">
      <div
        style="
          padding: 8px 0;
          font-size: 14px;
          color: #555;
          margin-bottom: 10px;
        "
      >
        <span v-for="(b, i) in store.breadcrumb.value" :key="b.id">
          {{ b.name }}
          <span v-if="i < store.breadcrumb.value.length - 1"> &gt; </span>
        </span>
      </div>
      <FileList
        :files="store.files.value"
        :loading="store.loadingFiles.value"
      />
    </div>
  </div>
</template>
