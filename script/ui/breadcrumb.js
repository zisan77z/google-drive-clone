import { getPath } from "../core/tree.js";
import { store } from "../state/store.js";

export function breadcrumb(id) {
  let datas = getPath(store.fileTree, id);


  if (!Array.isArray(datas)) return "";


   // 🔒 copy করো, mutate না
  const names = [...datas[0]];
  const ids   = [...datas[1]];


   // 🔥 Remove "My Drive" for recent / trash
  if (store.currentView === "recent" || store.currentView === "trash") {
    names.shift(); // remove My Drive
    ids.shift();
  }
    // 🔥 virtual root ADD করো
  if (store.currentView === "recent") {
    names.unshift("Recent");
    ids.unshift("recent");
  }

  if (store.currentView === "trash") {
    names.unshift("Trash");
    ids.unshift("trash");
  }

  let html = "";
  for (let i = 0; i < names.length; i++) {
    html += `<span data-id="${ids[i]}">${names[i]}</span>`;
    if (i < names.length - 1) {
      html += " > "; // separator
    }
  }

  return html;
}


export function updateBradCumb() {
  document.querySelector(".breadcrumb").innerHTML = breadcrumb(store.currentFolderId);
}



