import { store } from "../state/store.js";
import { findById, removeItem, getPath } from '../core/tree.js';

export function moveToTrash(id) {
   const item = findById(id, store.fileTree);
   const parentId = getPath(store.fileTree, id)[1];
   if (!item) return;
   if (!item.isTrashed) {
      item.parentId = parentId[parentId.length - 2];
      item.isTrashed = true;
      store.trash.push(item);
      removeFromTree(store.fileTree,item.id);
      store.save();
   }
}

export function getTrashList() {
   const trashList = store.trash;
   return Array.isArray(trashList) ? trashList : [];
}

export function restoreFromTrash(id) {
   const item = store.trash.find(i => i.id === id);
   if (!item) return;

   item.isTrashed = false;

  if (item.parentId) {
  const parent = findById(item.parentId, store.fileTree);
  if (parent && parent.children) {
    parent.children.push(item);
  } else {
    store.fileTree.push(item); // fallback
  }
}
   store.trash = store.trash.filter(i => i.id !== id);
   store.save();
}


export function deletePermanently(id) {
   const trashDatas = store.trash;
   if (trashDatas.some(i => i.id === id)) {
      removeItem(store.trash, id);
   }
   store.trash = store.trash.filter(i => i.id !== id);
   store.save();
}

export function emptyTrash() {
   let trashDatas = store.trash;
   trashDatas.forEach(d => deletePermanently(d.id));
}


function removeFromTree(tree, id) {
  for (let i = 0; i < tree.length; i++) {
    const item = tree[i];

    if (item.id === id) {
      tree.splice(i, 1);
      return true;
    }

    if (item.children && item.children.length) {
      const removed = removeFromTree(item.children, id);
      if (removed) return true;
    }
  }
  return false;
}
