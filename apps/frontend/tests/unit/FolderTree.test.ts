import { describe, it, expect, vi } from "vitest";

// Mock the composable
vi.mock("../../src/composables/useFolder", () => ({
  useFolder: () => ({
    folders: { value: [] },
    searchQuery: { value: "" },
    filteredFolders: { value: [] },
    loadRoot: vi.fn(),
  }),
}));

import { mount } from "@vue/test-utils";
import FolderTree from "../../src/components/FolderTree.vue";

describe("FolderTree", () => {
  it("renders the new folder button", () => {
    const wrapper = mount(FolderTree);
    expect(wrapper.text()).toContain("➕ New Folder");
  });
});
