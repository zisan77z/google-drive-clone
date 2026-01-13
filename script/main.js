import { renderLayout,createBreadcrumbContainer,$id } from "../script/ui/renderLayout.js";
import { renderSidebar } from "../script/ui/renderSidebar.js";
import { handleFileClick, renderFiles } from "../script/ui/renderFiles.js";
import { store } from "../script/state/store.js";
import { updateBradCumb } from "../script/ui/breadcrumb.js";
import {closeMenu } from "../script/ui/contextMenu.js";
import { findById, addItem ,creatDataObj,renameItem} from "../script/core/tree.js"; // findById import

import {openModal,closeModal, showCurrentsidebarItem} from "../script/actions/contextActions.js"
import { deletePermanently, moveToTrash ,restoreFromTrash} from "./core/trash.js";
import { goBack } from "./core/navigation.js";
const openbutton = document.querySelector("#action-o");
const deletebutton = document.querySelector("#action-d");
const movebutton = document.querySelector("#action-m");
const rename = document.querySelector("#rename");
const cancleBtn = $id("modal-cancel");
const saveBtn = $id("modal-save");
const input = $id("modal-input");
const creatFolderBtn = $id("new-folder-btn");
const createFileBtn = $id("new-file-btn");
let isCreatingNew = false;
let type = null;
let parentId = null;
const goBackBtn = document.getElementById("go-back");


/* ===================
   DEFAULT ACTIVATE
 =====================*/
// 1️⃣ Layout তৈরি
renderLayout();

// 2️⃣ Sidebar ডিফল্ট render (My Drive)
renderSidebar("drive");

// 4️⃣ Default folder render (currentFolder)
const currentFolder = findById(store.currentFolderId, store.fileTree);
if (currentFolder) {
  renderFiles(currentFolder);
}

// 5️⃣ Sidebar navigation click listener
document.querySelectorAll(".nav-item").forEach(item => {
  item.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    renderSidebar(item.dataset.type); // drive / recent / trash
  });
});



//7️⃣ Context menu hide on click outside
document.addEventListener("click", (e) => {
  if (!document.querySelector("#context-menu").classList.contains("hidden")) {
    closeMenu();
  }
});

/* ===================
  SIDEBAR ACTIVATE
 =====================*/
document.querySelectorAll(".nav-item").forEach(i => {
  i.addEventListener("click",() => {
 document.querySelectorAll(".nav-item").forEach(i => {
  i.classList.remove("active");
 });
     i.classList.add("active");
     store.currentView = i.dataset.type;
     showCurrentsidebarItem(i.dataset.type);
  });
});




/* ===================
MENU CONTEXT ACTIVATE 
 =====================*/
openbutton.addEventListener("click", () => {
 const item = findById(store.selectedItemId,store.fileTree);
 store.updateRecentFiles(item);
 handleFileClick(item);
});

rename.addEventListener("click", (e) => {
  e.preventDefault();
  e.stopPropagation();
  openModal();
});

deletebutton.addEventListener("click", () => {
  if(store.currentView === "trash"){
   const userInput = confirm("Do you want to delete this item prmanently ??");
   if(!userInput) return;
    deletePermanently(store.selectedItemId);
    renderFiles(store.trash);
    console.log(store.trash);
    renderSidebar("trash");
    return;
  }
  moveToTrash(store.selectedItemId);

  // sidebar update
  renderSidebar("drive");

  // main file-grid update (CURRENT folder)
  const currentFolder = findById(store.currentFolderId, store.fileTree);
  if (currentFolder) {
    renderFiles(currentFolder);
  }
});


movebutton.addEventListener("click", () => {
if(store.currentView === "trash"){
   const userInput = confirm("Do you want to restore the item");
   if(!userInput) return;
    restoreFromTrash(store.selectedItemId);
    renderFiles(store.trash);
    renderSidebar("trash");
    return;
  }
});








/* ===================
MODAL BUTTONS ACTIVATE
 =====================*/
// modal save
saveBtn.addEventListener("click", () => {
  if (isCreatingNew) {
    const dataObj = creatDataObj(input.value, type);
    addItem(store.fileTree, store.currentFolderId, dataObj);
  } else {
    // rename existing item
    renameItem(store.fileTree, store.selectedItemId, input.value);
  }

  store.save(); // save to localStorage

  // UI update
  renderSidebar("drive");
  renderFiles(currentFolder);
  updateBradCumb(); // breadcrumb update
  type = null;
  isCreatingNew = false;
  input.value = "";
  closeModal();
});

cancleBtn.addEventListener("click",() => {
 closeModal();
});

/* ===================
HEADER BUTTON ACTIVATE
 =====================*/

// sidber create folder btn init
creatFolderBtn.addEventListener("click", (e) => {
  openModal();
  isCreatingNew = true;
  type = e.currentTarget.dataset.type;
});
// sidber create file btn init
createFileBtn.addEventListener("click", (e) => {
   openModal();
  isCreatingNew = true;
  type = e.currentTarget.dataset.type;
});
//go back btn 
goBackBtn.addEventListener("click", () => {
  goBack();
});
