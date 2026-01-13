import { ITEM_TYPES } from "../utils/constants.js";
import { store } from "../state/store.js";
import { renderFiles } from "./renderFiles.js"; // main file render
import { handleFolderClick,handleFileClick } from "./renderFiles.js"; // folder open

function renderFolderTree(folders,viewType = "drive") {
  const container = document.createElement("div");

  folders.forEach(f => {
     if (viewType !== "trash" && f.isTrashed) return;
    const folderDiv = document.createElement("div");
    folderDiv.classList.add("folder");
    folderDiv.dataset.id = f.id;
    folderDiv.dataset.type = f.type;
    folderDiv.textContent = `${f.type === ITEM_TYPES.FILE ? "📝" : "📁"} ${f.name}`;

    // ✅ Add click listener here
    folderDiv.addEventListener("click", () => {
      // Remove active from others
      document.querySelectorAll(".folder").forEach(fd => fd.classList.remove("active"));
      folderDiv.classList.add("active");

      // Only open folder if it's a folder
      if (f.type === ITEM_TYPES.FOLDER) {
        handleFolderClick(f.id);
      }
      if (f.type === ITEM_TYPES.FILE) {
        // file select / preview logic ekhane
        handleFileClick(f);
        console.log("File clicked:", f.name);
      }
    });

    container.appendChild(folderDiv);

    // Recursively add children
    if (f.type === ITEM_TYPES.FOLDER && f.children?.length) {
      const nested = renderFolderTree(f.children);
      nested.classList.add("nested");
      container.appendChild(nested);
    }
  });

  return container;
}

export function renderSidebar(type) {
  const foldertree = document.querySelector(".folder-tree");
  foldertree.innerHTML = "";

  let tree;
  if (type === "drive") tree = store.fileTree;
  else if (type === "recent") tree = store.recentFiles;
  else if (type === "trash") tree = store.trash;

  const treeDOM = renderFolderTree(tree,type);
  foldertree.appendChild(treeDOM);
}
