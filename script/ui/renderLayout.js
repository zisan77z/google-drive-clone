import { breadcrumb } from "./breadcrumb.js";
import { store } from "../state/store.js";


export const $id = (id) => document.getElementById(id);
const $elm = (selector) => document.querySelector(selector);


export function renderLayout() {
  const app = clearLayout(".layout");
  const aside = createSidebarContainer();
  const mainCon = createMainContentContainer();
  const breadcrumbContainer = createBreadcrumbContainer();
  mainCon.prepend(breadcrumbContainer);
  app.appendChild(aside);
  app.appendChild(mainCon);
}

export function clearLayout(id) {
  const app = $elm(id);
  app.innerHTML = "";
  return app;
}
// for future export function createTopbar() {}
export function createSidebarContainer() {
  const aside = document.createElement("aside");
  aside.className = "sidebar";
  aside.id = "sidebar";

  const  nav = `
      <nav class="nav">
        <div class="nav-item active" data-type="drive">My Drive</div>
        <div class="nav-item" data-type="recent">Recent</div>
        <div class="nav-item" data-type="trash">Trash</div>
      </nav>
      <div class="folder-tree">
      
      </div>`;
      aside.innerHTML = nav
  return aside;
}

export function createBreadcrumbContainer() {
  const container = document.createElement("div");
  container.classList.add("breadcrumb");
  container.innerHTML = breadcrumb(store.currentFolderId);
  return container;
}

export function createMainContentContainer() {
  const main = document.createElement("main");
  main.classList.add("content")
 const div = document.createElement("div");
 div.classList.add("file-grid");
 main.append(div);
 return main;
}






