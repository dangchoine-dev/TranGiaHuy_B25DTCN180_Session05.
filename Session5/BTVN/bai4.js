let id = [];
let name = [];
let status = [];

let n = Number(prompt("Nhập số sách:"));

for (let i = 0; i < n; i++) {
    id.push(prompt("Mã sách:"));
    name.push(prompt("Tên sách:"));

    let s = Number(prompt("Tình trạng (1 nhẹ, 2 nặng, 3 sửa gấp):"));
    if (s === 1) status.push("Hỏng nhẹ");
    if (s === 2) status.push("Hỏng nặng");
    if (s === 3) status.push("Cần sửa gấp");
}

console.log("Danh sách ban đầu:");
for (let i = 0; i < id.length; i++) {
    console.log(id[i] + " - " + name[i] + " - " + status[i]);
}

let maSua = prompt("Nhập mã sách cần sửa:");
for (let i = 0; i < id.length; i++) {
    if (id[i] === maSua) {
        let s = Number(prompt("Tình trạng mới (4 đã sửa, 5 loại bỏ):"));
        if (s === 4) status[i] = "Đã sửa xong";
        if (s === 5) status[i] = "Loại bỏ";
    }
}

console.log("Danh sách sau sửa:");
for (let i = 0; i < id.length; i++) {
    console.log(id[i] + " - " + name[i] + " - " + status[i]);
}

let sua = 0;
let bo = 0;

for (let i = 0; i < status.length; i++) {
    if (status[i] === "Đã sửa xong") sua++;
    if (status[i] === "Loại bỏ") bo++;
}

console.log("Đã sửa xong: " + sua);
console.log("Loại bỏ: " + bo);
