let books = [];
let n = Number(prompt("Nhập số sách:"));
for (let i = 0; i < n; i++) {
    let id = prompt("Mã sách:");
    let name = prompt("Tên sách:");
    let quantity = Number(prompt("Số lượng:"));
    books.push(id);
    books.push(name);
    books.push(quantity);
}
for (let i = 0; i < books.length; i += 3) {
    console.log(i / 3 + 1);
    console.log("Mã: " + books[i]);
    console.log("Tên: " + books[i + 1]);
    console.log("Còn: " + books[i + 2]);
}
let dem = 0;
for (let i = 0; i < books.length; i += 3) {
    if (books[i + 2] <= 5) {dem++;}
}
console.log("Sách còn ít (≤5): " + dem);
