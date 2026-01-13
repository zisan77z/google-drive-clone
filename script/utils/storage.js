export function saveToStorage(name,value){
  localStorage.setItem(name,JSON.stringify(value));
}

export function loadToStorage(name){
 return JSON.parse(localStorage.getItem(name));
}