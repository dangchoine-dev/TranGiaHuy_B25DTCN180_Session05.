let maTheDocGia = [];
let tenDocGia = [];
let maSachMuon = [];
let soNgayQuaHan = [];
let n = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));
for (let i = 0; i < n; i++) {
    let maThe = prompt("Nhập mã thẻ bạn đọc thứ " + (i + 1) + ":");
    let ten = prompt("Nhập tên bạn đọc thứ " + (i + 1) + ":");
    let sach = prompt("Nhập mã sách đang mượn:");
    let ngay = parseInt(prompt("Nhập số ngày quá hạn:"));
    maTheDocGia.push(maThe);
    tenDocGia.push(ten);
    maSachMuon.push(sach);
    soNgayQuaHan.push(ngay);
}
let dem10 = 0;
let dem7 = 0;
let maxIndex = 0;
for (let i = 0; i < n; i++) {
    if (soNgayQuaHan[i] >= 10) {
        dem10++;
    }
    if (soNgayQuaHan[i] >= 7) {
        dem7++;
    }
    if (soNgayQuaHan[i] > soNgayQuaHan[maxIndex]) {
        maxIndex = i;
    }
}
console.log("Tổng số bạn đọc quá hạn >= 10 ngày: " + dem10);
console.log("Bạn đọc mượn cả JS và PYT:");
for (let i = 0; i < n; i++) {
    if (maSachMuon[i].indexOf("JS") != -1 &&
        maSachMuon[i].indexOf("PYT") != -1) {
        console.log(maTheDocGia[i]);
    }
}
console.log(
    "Bạn đọc quá hạn nhiều nhất: " +
    tenDocGia[maxIndex] +
    " (" + soNgayQuaHan[maxIndex] + " ngày)"
);
if (dem7 == 0) {
    console.log("Tình hình trả sách hôm nay khá tốt!");
} else if (dem7 <= 4) {
    console.log("Cần gửi nhắc nhở cho một số bạn đọc!");
} else {
    console.log("Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
}
