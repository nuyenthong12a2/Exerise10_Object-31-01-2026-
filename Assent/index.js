let phoneList = [
    { id: 1, name: "MoriKoGoRo", phone: "123456789" }
];

let loop = true;

while (loop) {
    let userInput = prompt("Mời nhập (C/R/U/D/E):").toUpperCase();


    if (userInput === "C") {
        let newName = prompt("Nhập tên:");
        let newPhone = prompt("Nhập số điện thoại:");

        // Validate: Không để trống và số điện thoại phải là số
        if (newName === "" || newPhone === "") {
            alert("Lỗi: Không được để trống tên hoặc số điện thoại!");
        } else if (isNaN(newPhone)) {
            alert("Lỗi: Số điện thoại phải là chữ số!");
        } else {
            let newContact = {
                id: phoneList.length > 0 ? phoneList[phoneList.length - 1].id + 1 : 1,
                name: newName,
                phone: newPhone
            };
            phoneList.push(newContact);
            alert("Thêm thành công!");
        }

    // --- CHỨC NĂNG XEM (READ) ---
    } else if (userInput === "R") {
        if (phoneList.length === 0) {
            alert("Danh bạ trống!");
        } else {
            let result = "--- DANH BẠ ---\n";
            phoneList.forEach(c => result += `${c.id}. ${c.name} - ${c.phone}\n`);
            alert(result);
        }

    // --- CHỨC NĂNG SỬA (UPDATE) ---
    } else if (userInput === "U") {
        let idUpdate = Number(prompt("Nhập ID cần sửa:"));
        let contact = phoneList.find(c => c.id === idUpdate);

        if (!contact) {
            alert("Lỗi: ID không tồn tại!");
        } else {
            let nameEdit = prompt("Tên mới:", contact.name);
            let phoneEdit = prompt("Số mới:", contact.phone);
            
            if (nameEdit !== "" && phoneEdit !== "" && !isNaN(phoneEdit)) {
                contact.name = nameEdit;
                contact.phone = phoneEdit;
                alert("Cập nhật thành công!");
            } else {
                alert("Dữ liệu mới không hợp lệ!");
            }
        }

    // --- CHỨC NĂNG XÓA (DELETE) ---
    } else if (userInput === "D") {
        let idDelete = Number(prompt("Nhập ID cần xóa:"));
        let index = phoneList.findIndex(c => c.id === idDelete);

        if (index === -1) {
            alert("Lỗi: Không tìm thấy ID này để xóa!");
        } else {
            phoneList.splice(index, 1);
            alert("Đã xóa thành công!");
        }

    // --- THOÁT (EXIT) ---
    } else if (userInput === "E") {
        alert("Tạm biệt!");
        loop = false;

    } else {
        alert("Lệnh không hợp lệ!");
    }
}
   

