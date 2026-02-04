let booksId = [];
let booksName = [];
let booksCategory = [];
let inventoryQuantity = [];
let n = Number(prompt("Có bao nhiêu sách?"));
for (let i = 0; i < n; i++) {
    let id = prompt("Nhập mã sách:");
    booksId.push(id);
    let name = prompt("Nhập tên sách:");
    booksName.push(name);
    let category = prompt("Nhập thể loại:");
    booksCategory.push(category);
    let quantity = Number(prompt("Nhập tồn kho:"));
    inventoryQuantity.push(quantity);
}
let demLapTrinh = 0;
for (let i = 0; i < booksCategory.length; i++) {
    if (booksCategory[i].indexOf("Lập trình") != -1) {
        demLapTrinh++;
    }
}
console.log("Tổng số sách Lập trình: " + demLapTrinh);
console.log("Mã sách JavaScript và Web:");
for (let i = 0; i < booksCategory.length; i++) {
    if (booksCategory[i].indexOf("JavaScript") != -1 &&
        booksCategory[i].indexOf("Web") != -1) {
        console.log(booksId[i]);
    }
}
let min = inventoryQuantity[0];
let minIndex = 0;
for (let i = 1; i < inventoryQuantity.length; i++) {
    if (inventoryQuantity[i] < min) {
        min = inventoryQuantity[i];
        minIndex = i;
    }
}
console.log("Sách tồn kho thấp nhất:");

