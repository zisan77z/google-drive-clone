import { loadToStorage, saveToStorage } from "../utils/storage.js";
import { ITEM_TYPES, ROOT_ID } from "../utils/constants.js";
import { generateUniqueId, formatDate } from "../utils/helper.js";


export function creatDataObj(name, type){
  let obj = null;
  if (type === ITEM_TYPES.FOLDER) {
   obj = {
      id: generateUniqueId(),
      name: name,
      type:ITEM_TYPES.FOLDER,
      children: [],      // only for folders
      createdAt: formatDate(),
      updatedAt: null,
      isTrashed:false
    }
  } else {
      obj = {
      id: generateUniqueId(),
      name: name,
      type: ITEM_TYPES.FILE,
      createdAt: formatDate(),
      updatedAt: null,
      isTrashed:false,
      content:""
    }
  }
  console.log(type);
  return obj;
}
export function addItem(fileTree, currentFolderId, dataObject) {
  const parent = findById(currentFolderId, fileTree);
  if (parent) {
    if (parent.type === ITEM_TYPES.FOLDER && parent.children) {
      parent.children.push(dataObject);
    }
  }
  if (!parent) fileTree.push(dataObject);
}

export function findById(id, items) {
  for (let i of items) {

    // 1️⃣ check self
    if (i.id === id) {
      return i;
    }

    // 2️⃣ dive into children if folder
    if (i.type === ITEM_TYPES.FOLDER && i.children?.length) {
      const found = findById(id, i.children);

      // 3️⃣ bubble up result
      if (found) {
        return found;
      }
    }
  }

  // 4️⃣ nothing found
  return null;
}

export function renameItem(tree, id, newName) {
  const item = findById(id, tree)
  if (item) {
    item.name = newName;
    item.updatedAt = formatDate();
  }
  return tree;
}

export function removeItem(tree, id) {
  const parentId = findParentId(tree, id);
  const item = findById(id, tree);

  if (parentId && item) {
    const parentF = findById(tree, parentId);
    parentF.children = parentF.children.filter(i => i.id !== item.id);
  } else {
    const index = tree.findIndex(i => i.id === id);
    if (index !== -1) tree.splice(index, 1);
  }
}


export function getPath(tree, id) {
  let pathArr = [];
  let pathId = [];
  function traverse(items) {
    for (let item of items) {
      if (item.id === id) {
        pathArr.push(item.name); // leaf node push
        pathId.push(item.id);
        return true; // node found
      }

      if (item.type === ITEM_TYPES.FOLDER && item.children?.length) {
        const foundInChild = traverse(item.children);
        if (foundInChild) {
          pathArr.unshift(item.name); // parent push at front
          pathId.unshift(item.id);
          return true; // bubble up
        }
      }
    }
    return false; // not found in this branch
  }

  traverse(tree);
  return [pathArr,pathId]; // final path array
}

export function moveItem(tree, sourceId, targetId) {
  //step 1
  const item = findById(sourceId, tree);
  const parentId = findParentId(tree, sourceId);
  // 2
  const tergetF = findById(targetId, tree);
  const t = tergetF.type === ITEM_TYPES.FOLDER ? tergetF : null;
  // 3
  const parentF = findById(parentId, tree);
  parentF.children = parentF.children.filter(i => i.id !== sourceId);

  // 4
  t.children.push(item);

  return tree;
}

export function findParentId(tree, targetId) {
  for (let i of tree) {
    // ১. চেক করুন এই ফোল্ডারের সরাসরি সন্তানদের (children) মধ্যে targetId আছে কিনা
    if (i.children?.length > 0) {
      const isDirectParent = i.children.some(child => child.id === targetId);

      if (isDirectParent) {
        return i.id; // সরাসরি প্যারেন্ট পাওয়া গেছে
      }

      // ২. যদি সরাসরি সন্তান না হয়, তবে সন্তানদের ভেতরে গিয়ে খুঁজুন (Recursion)
      const foundInSubtree = findParentId(i.children, targetId);
      if (foundInSubtree) {
        return foundInSubtree;
      }
    }
  }

  return null; // যদি কোথাও না পাওয়া যায়
}