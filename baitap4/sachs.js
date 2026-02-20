class Sach {
    constructor(tacgia, tieuDe, namXuatBan, trangthai) {
        this.tacgia = tacgia;
        this.tieuDe = tieuDe;
        this.namXuatBan = namXuatBan;
        this.trangthai = trangthai;
    }
    kiemTraNamXuatBan() {
        return this.namXuatBan >= 1965;
    }
    kiemTraTrangThai() {
        return this.trangthai ? "Vẫn có thể mượn" : "Không thể mượn";
    }
}
class DanhSachSach {
    constructor() {
        this.danhSach = [];
    }
    themSach(sach) {
        this.danhSach.push(sach);
    }
    locTheoTacGia(tacgia) {
        return this.danhSach.filter(
            sach => sach.tacgia === tacgia
        );
    }
    locTheoTrangThai(trangthai) {
        return this.danhSach.filter(
            sach => sach.trangthai === trangthai
        );
    }
}
const sach1 = new Sach(
    'Harper Lee',
    'To Kill a Mockingbird',
    2020,
    true
);
const sach2 = new Sach(
    'Ray Bradbury',
    'Fahrenhelt 451',
    2022,
    false
);
const dsSach = new DanhSachSach();
dsSach.themSach(sach1);
dsSach.themSach(sach2);
console.log(sach1.kiemTraNamXuatBan());  
console.log(sach1.kiemTraTrangThai());      
console.log(dsSach.locTheoTacGia('Harper Lee'));
console.log(dsSach.locTheoTrangThai(true));
