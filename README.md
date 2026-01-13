# File Manager UI

A browser-based **File Manager** inspired by Google Drive, built with **Vanilla JavaScript, HTML, and CSS**.  
It supports **folders, files, trash, recent items, context menus, and file editing**, all stored in the browser's **localStorage**.

---

## **Demo**
![File Manager Screenshot](screenshot.png)  
*(Add a screenshot of your app here)*

---

## **Features**

### **File & Folder Management**
- Create new folders and files via sidebar + modal
- Rename files and folders
- Move items to **Trash** (soft delete)
- Restore items from Trash
- Delete items permanently (confirmation alert)
- Supports nested folders
- Editable file content (auto-saves changes)

### **Views**
- **Drive:** hierarchical folder/file structure
- **Recent:** last opened files/folders (max 10)
- **Trash:** deleted items, can restore or delete permanently

### **Navigation**
- Sidebar navigation: **Drive**, **Recent**, **Trash**
- Folder Tree with recursive nested folders
- **Go Back button**:
  - Drive → parent folder
  - Recent / Trash → top-level view
- Breadcrumb navigation updates dynamically

### **File Grid / File Cards**
- Folder: 📁  
- File: 📝  
- Click → selects/highlights  
- Double-click → open folder or file editor  
- Right-click → opens context menu

### **Context Menu**
- Options: Open, Rename, Delete, Move (Move button ready for future)
- Auto-hide when clicking outside

### **Modal Dialogs**
- For creating or renaming items
- Updates UI and localStorage after action

### **File Editor**
- Opens on double-clicking a file
- Editable content
- Auto-saves to the file object

### **Recent & Trash Management**
- Tracks last opened items (Recent)
- Trash supports restore and permanent delete
- UI updates dynamically based on current view

### **Local Storage**
- Saves `fileTree`, `recentFiles`, and `trash`
- Persistent across browser sessions

### **Utilities**
- Unique ID generator
- Date formatting
- Debounce function
- Tree helpers (`findById`, `getPath`, `addItem`, `removeItem`, `renameItem`, `moveItem`)

---

## **Project Structure**

```

/file-manager-ui
├── index.html
├── style.css
└── js/
├── main.js
├── state/
│    ├── store.js
│    └── initialData.js
├── core/
│    ├── tree.js
│    ├── navigation.js
│    └── trash.js
├── ui/
│    ├── renderLayout.js
│    ├── renderSidebar.js
│    ├── renderFiles.js
│    ├── breadcrumb.js
│    └── contextMenu.js
└── utils/
├── helpers.js
├── constants.js
└── storage.js
└── actions/
└── contextAction.js

````

---

## **Getting Started**

### **1. Clone the repository**
```bash
git clone https://github.com/yourusername/file-manager-ui.git
cd file-manager-ui
````

### **2. Open `index.html`**

* No server required; just open in a browser
* All data is stored in **localStorage**

### **3. Usage**

* Click sidebar items (Drive, Recent, Trash)
* Use **+ New Folder** or **+ New File**
* Right-click files/folders to open context menu
* Double-click folders to open, files to edit
* Use **Go Back** button to navigate up

---

## **Future Enhancements**

* Drag & drop file/folder support
* Multi-select files/folders
* File previews (images, PDFs)
* Search, filter, and sort
* Undo/Redo actions
* Move button functionality

---

## **Technologies**

* **Vanilla JavaScript**
* **HTML5 & CSS3**
* **LocalStorage** for persistent data

---

## **License**

This project is **open-source**. Feel free to use and modify it.

---

## **zisan77z**

* Your Name
* GitHub: [zisan77z](https://github.com/zisan77z)




