let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let chon = "";
do {
    chon = prompt(
        "=== QUản ly thư viện4.0 ===\n" +
        "1. Xem danh sachs\n" +
        "2. Thêm sách\n" +
        "3. Mượn sách\n" +
        "4. Sửa têm sách\n" +
        "5. Sắp xếp A-Z\n" +
        "0. Thoát\n\n" +
        "Nhập lựa chọn của bạn:"
    );
    switch (chon) {
        case "1":
            console.log("So sach: " + books.length);
            for (let i = 0; i < books.length; i++) {
                console.log((i + 1) + ". " + books[i]);
            }
            break;
        case "2":
            let them = prompt("Nhap ten sach moi:");
            if (them != "") {
                books.push(them);
                console.log("Da them sach!");
            }
            break;
        case "3":
            let muon = prompt("Nhap ten sach muon muon:");
            let vt = books.indexOf(muon);
            if (vt == -1) {
                console.log("Khong co sach nay!");
            } else {
                books.splice(vt, 1);
                console.log("Da muon sach: " + muon);
            }
            break;
        case "4":
            let cu = prompt("Nhap ten sach can sua:");
            let index = books.indexOf(cu);
            if (index == -1) {
                console.log("Khong tim thay sach!");
            } else {
                let moi = prompt("Nhap ten sach moi:");
                books[index] = moi;
                console.log("Sua thanh cong!");
            }
            break;
        case "5":
            books.sort();
            console.log("Danh sach sau sap xep:");
            for (let i = 0; i < books.length; i++) {
                console.log((i + 1) + ". " + books[i]);
            }
            break;
        case "0":
            console.log("Tam biet!");
            break;
        default:
            console.log("Nhap sai, thu lai!");
    }
} while (chon != "0");
