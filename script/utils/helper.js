export const generateUniqueId = () => `${Date.now()}-${Math.floor(Math.random() * 10000)}`;

export function formatDate(){
let d = new Date();
let day = String(d.getDate()).padStart(2,'0');
let month = String(d.getMonth()+1).padStart(2,'0');
let year = d.getFullYear();
let formatted = `${day}-${month}-${year}`;
return formatted;
} 


// export function debounce(fn,delay){
//   setTimeout(()=> {fn()},delay = 3000);
// }

export function debounce(fn, delay = 300) {
  let timer;
  return function(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}