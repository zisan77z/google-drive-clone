import { store } from "../state/store.js";
import { findById, getPath } from "../core/tree.js";
import { ITEM_TYPES, ROOT_ID } from "../utils/constants.js";
import { showCurrentsidebarItem } from "../actions/contextActions.js";

import { renderFiles } from "../ui/renderFiles.js";
import { breadcrumb,updateBradCumb } from "../ui/breadcrumb.js";




// export function goBack() {
//   const pathId = getPath(store.fileTree, store.currentFolderId)[1];
//   console.log(pathId);
//   const parentId = pathId.length > 1 ? pathId[pathId.length - 2] : ROOT_ID;
//   store.currentFolderId = parentId;
//   const folder = findById(store.currentFolderId, store.fileTree);
//   renderFiles(folder);
//   const breadcumbData = breadcrumb(store.currentFolderId);
//   updateBradCumb(breadcumbData);
// }
export function goBack() {
  console.log("Go Back clicked");
  
  if (store.currentView === "drive") {
    const pathId = getPath(store.fileTree, store.currentFolderId)[1];
    const parentId = pathId.length > 1 ? pathId[pathId.length - 2] : ROOT_ID;
    store.currentFolderId = parentId;

    const folder = findById(store.fileTree, store.currentFolderId);
    renderFiles(folder);               // drive children
  } else if (store.currentView === "recent") {
    // Recent view → Go Back = top-level Recent items
    store.currentFolderId = null;      // optional, indicate top-level
    renderFiles(store.recentFiles);    // recent array
  } else if (store.currentView === "trash") {
    // Trash view → Go Back = top-level Trash items
    store.currentFolderId = null;
    renderFiles(store.trash);          // trash array
  }

  // Breadcrumb is always built from fileTree, first element replaced
  const breadcumbData = breadcrumb(store.currentFolderId || ROOT_ID);
  updateBradCumb(breadcumbData);
}

export function setCurrentFolder(id) {
  const folder = findById(store.fileTree, id);
  if (folder && folder.type === ITEM_TYPES.FOLDER && !folder.isTrashed) {
    store.currentFolderId = folder.id;
  }
}




