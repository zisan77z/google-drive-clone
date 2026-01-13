import { ITEM_TYPES } from "../utils/constants.js";
import { openMenu } from "./contextMenu.js";
import { store } from "../state/store.js";
import { findById } from "../core/tree.js";
import { breadcrumb,updateBradCumb } from "./breadcrumb.js";

export function renderFile(data) {
  const card = document.createElement("div");
  card.classList.add("file-card");

  card.dataset.type = data.type;
  card.dataset.id = data.id;

  const icon = document.createElement("div");
  icon.classList.add("file-icon");
  icon.textContent = data.type === ITEM_TYPES.FOLDER ? "📁" : "📝";

  const name = document.createElement("div");
  name.classList.add("file-name");
  name.textContent = data.name;

  card.appendChild(icon);
  card.appendChild(name);

  return card;
}

// export function renderFiles(folder) {
//   const fileGrid = document.querySelector(".file-grid");
//   fileGrid.innerHTML = ""; // clear previous content

//   folder.children?.forEach(child => {
//     if(child.isTrashed) return; //new add
//     const card = renderFile(child);
//     fileGrid.appendChild(card);

//     // ✅ click handler: active highlight
//     card.addEventListener("click", () => {
//       document.querySelectorAll(".file-card").forEach(c => c.classList.remove("active"));
//       card.classList.add("active");
//     });

//     // ✅ double click: folder open
//     if (child.type === ITEM_TYPES.FOLDER) {
//       card.addEventListener("dblclick", () => handleFolderClick(child.id));
//     }
//     if (child.type === ITEM_TYPES.FILE) {
//       card.addEventListener("dblclick", () => handleFileClick(child));
//     }

//     // ✅ right click: context menu
//     card.addEventListener("contextmenu", (e) => {
//       store.selectedItemId = e.currentTarget.dataset.id;
//       console.log(store.selectedItemId);
//       e.preventDefault();
//       openMenu(e.clientX, e.clientY, child.id);
//     });
//   });
// }
export function renderFiles(folder) {
  const fileGrid = document.querySelector(".file-grid");
  fileGrid.innerHTML = "";

  const items = Array.isArray(folder) ? folder : folder.children || [];

  items.forEach(child => {
    // 🔥 KEY FIX
    if (child.isTrashed && folder !== store.trash) return;

    const card = renderFile(child);
    fileGrid.appendChild(card);

    card.addEventListener("click", () => {
      document.querySelectorAll(".file-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    });

    if (child.type === ITEM_TYPES.FOLDER && folder !== store.trash) {
      card.addEventListener("dblclick", () => {
        handleFolderClick(child.id)
        store.updateRecentFiles(child);
      });
    }

    if (child.type === ITEM_TYPES.FILE && folder !== store.trash) {
      card.addEventListener("dblclick", () => {handleFileClick(child)
        store.updateRecentFiles(child);
      });
    }

    card.addEventListener("contextmenu", (e) => {
      store.selectedItemId = e.currentTarget.dataset.id;
      e.preventDefault();
      openMenu(e.clientX, e.clientY, child.id);
    });
  });
}

export function handleFolderClick(folderId) {
  store.currentFolderId = folderId;
  const folder = findById(folderId, store.fileTree);
  if (!folder) return;

  renderFiles(folder);           // main content update
  const breadcumbData = breadcrumb(folderId);    // breadcrumb update
  updateBradCumb(breadcumbData);
}

export function handleFileClick(item) {
  store.currentFolderId = item.id;
  const fileGrid = document.querySelector(".file-grid");
  fileGrid.innerHTML = ""; // clear previous content

  // ✅ If it's a FILE, open editor instead of showing file cards
  if (item.type === ITEM_TYPES.FILE) {
    const editorDiv = document.createElement("div");
    editorDiv.classList.add("editor-container");
    
    const editable = document.createElement("div");
    editable.classList.add("editor");
    editable.contentEditable = "true";
    editable.innerHTML = item.content || ""; // load previous content if exists
    editable.setAttribute("spellcheck", "false"); // optional

    // Optional: autosave content to item object
    editable.addEventListener("input", (e) => {
      item.content = e.target.innerHTML;
    });

    editorDiv.appendChild(editable);
    fileGrid.appendChild(editorDiv);

    return; // exit early
  }
}
