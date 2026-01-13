import {generateUniqueId} from "../utils/helper.js";
import { ROOT_ID,ITEM_TYPES } from "../utils/constants.js";
export const initialData = [{
  id: ROOT_ID,
  name: "My Drive",
  type: ITEM_TYPES.FOLDER,
  children: [
    {
      id: generateUniqueId(),
      name: "Projects",
      type: ITEM_TYPES.FOLDER,
      children: [
        { id: generateUniqueId(), name: "Frontend", type: ITEM_TYPES.FOLDER, children: [] },
        { id: generateUniqueId(), name: "Backend", type: ITEM_TYPES.FOLDER, children: [] },
      ]
    },
    {
      id: generateUniqueId(),
      name: "Notes.txt",
      type: ITEM_TYPES.FILE
    },
    {
      id: generateUniqueId(),
      name: "Todo.md",
      type: ITEM_TYPES.FILE
    }
  ]
}];


