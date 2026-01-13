import { initialData } from '../state/initialData.js';
import { loadToStorage, saveToStorage } from '../utils/storage.js';
import { MAX_RECENT_FILES, ROOT_ID } from '../utils/constants.js';

export const store = {
  fileTree: loadToStorage('fileTree') || initialData,
  currentFolderId: ROOT_ID,
  selectedItemId: null,
  recentFiles: loadToStorage('recentFiles') || [],
  trash: loadToStorage('trash') || [],
  currentView: null || "drive",
  goBackClick:false,
 
  save() {
    saveToStorage('fileTree', this.fileTree);
    saveToStorage('recentFiles', this.recentFiles.slice(0, MAX_RECENT_FILES));
    saveToStorage('trash', this.trash);
  },
   updateRecentFiles(item) {
  let foundItemIndex = store.recentFiles.findIndex(i => i.id === item.id);

  if (foundItemIndex !== -1) {
    store.recentFiles.splice(foundItemIndex, 1);
  }
  if (store.recentFiles.length > MAX_RECENT_FILES) {
    store.recentFiles.splice(MAX_RECENT_FILES, store.recentFiles.length - MAX_RECENT_FILES);
  }

  store.recentFiles.unshift(item);
  this.save();
  store.save();
},
  restoreFromTrash() {

  },
};

