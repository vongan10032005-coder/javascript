function taoSV() {
    let danhsachsinhvien =[];
    function themSinhVien(hoten,lop) {
        const sinhvien = {
            hoten: hoten,
            lop: lop
        };
        danhsachsinhvien.push(sinhvien);
    }
    function getDanhsachSinhVien() {
        console.log(danhsachsinhvien);
        return danhsachsinhvien;
    }
    return {
        themSinhVien,
        getDanhsachSinhVien
    };
}
const quanlysv = taoSV();
quanlysv.themSinhVien("Diem My", "23CNTT1");
quanlysv.themSinhVien("Thuc Nhi", "23CNTT1");
quanlysv.getDanhsachSinhVien();