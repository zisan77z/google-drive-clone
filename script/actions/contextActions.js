import { findById } from "../core/tree.js";
import { store } from "../state/store.js";
import { updateBradCumb } from "../ui/breadcrumb.js";
import { renderFiles } from "../ui/renderFiles.js";
import { renderSidebar } from "../ui/renderSidebar.js";

export function openModal() {
  document.querySelector(".modal").classList.remove("hidden");
}

export function closeModal() {
  document.querySelector(".modal").classList.add("hidden");
}


export function showCurrentsidebarItem(type){
  if (type === "drive") {
    updateBradCumb();
    renderSidebar("drive");
    renderFiles(store.fileTree);
  }
   if (type === "recent") {
     updateBradCumb();
     renderSidebar("recent");
     renderFiles(store.recentFiles);
  }
   if (type === "trash") {
    updateBradCumb();
     renderSidebar("trash");
     renderFiles(store.trash);
  }
}

