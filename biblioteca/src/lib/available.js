export function logExecutionOrder() {
  setTimeout(() => console.log("macrotask"), 0); 
  Promise.resolve().then(() => console.log("microtask")); 
  console.log("sincrono"); 
}
export function checkAvailability(book, emprestado = false) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(book.available && !emprestado), 900);
  });
}
