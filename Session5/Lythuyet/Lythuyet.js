// console.log("Hello");

// // cach khoi tao mảng
// let listNumber = [1, 2, 3, 4, 5 ,6 ,7];
// let number = [];

// // lay gia tri trong mang
// // tại chỉ số thứ 3 (index = 3)
// // tại phần tử thứ 3 (index = 2)

// console.log(listNumber[3]); 

// // cập nhật giá trị trong mảng
// //cập nhật tại phần tử thứ 5 (index = 4)
// listNumber[4] = 10;
// console.log(`phần tử thứ 5 ssau khi cập nhật ${listNumber[4]}`);

// xóa giả trị trong mảng
//xóa phần tử đẩu mảng :
// console.log(`${listNumber} : ${listNumber.length} `);
// listNumber.shift();
// console.log(`${listNumber} : ${listNumber.length} `);

// //xóa phần tử cuối mảng : pop()

// console.log(`${listNumber} : ${listNumber.length} `);
// listNumber.pop();
// listNumber.pop();
// console.log(`${listNumber} : ${listNumber.length} `);

// xáo phầm tử tại vị trí bất kì
// console.log(`${listNumber} : ${listNumber.length} `);
// listNumber.splice(3 , 1);
// console.log(`${listNumber} : ${listNumber.length} `);

// // thêm giá trị vào mảng
// // thêm phần tử vào đầu mảng : unshift()
// console.log(`${listNumber} : ${listNumber.length} `);
// listNumber.unshift(-1);
// console.log(`${listNumber} : ${listNumber.length} `);

// // thêm phần tử vào cuối mảng : push()
// console.log(`${listNumber} : ${listNumber.length} `);
// listNumber.push(2);
// console.log(`${listNumber} : ${listNumber.length} `);

// // them phần tử vào vị trí bất kì : splice()
// console.log(`${listNumber} : ${listNumber.length} `);
// listNumber.splice(2,0,10);
// console.log(`${listNumber} : ${listNumber.length} `);

let listNumber = [1, 2, 3, 4, 5 ,6 ,7];
let numbers = [];

for (let index = 0; index < listNumber.length; index++) {
    // console.log(`phần tử thứ ${index + 1} = ${listNumber[index]}`);
    sum += listNumber[index];
}

// console.log(sum / listNumber.length).toFixed(2);

for (const index in listNumber) {
    console.log(index);
}

for (const value of listNumber) {
    console.log(value);
}