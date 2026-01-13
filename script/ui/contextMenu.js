const menu = document.querySelector("#context-menu");

export function openMenu(x, y,id) {
  menu.style.left = x + "px";
  menu.style.top  = y + "px";
  menu.classList.remove("hidden");
  menu.dataset.id = id;
}

export function closeMenu() {
  menu.classList.add("hidden");
}

