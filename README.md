# Sổ điểm SUNEDU

Ứng dụng web tính điểm trung bình, GPA tích lũy, xếp hạng theo tỉ lệ phần trăm và xuất bảng điểm Excel (`.xlsx`) chuyên nghiệp dành cho **Học sinh** và **Sinh viên**.

Toàn bộ dữ liệu được lưu trực tiếp trên trình duyệt (`localStorage`), hoạt động mượt mà mà không cần cài đặt backend hay cơ sở dữ liệu.

---

## ✨ Tính năng nổi bật

### 1. Chế độ Học sinh (`hoc-sinh.html`)

* **Tính điểm linh hoạt:** Hỗ trợ tính điểm trung bình môn theo **Học kỳ 1**, **Học kỳ 2** và **Cả năm**.
* **Tùy biến hệ số:** Mặc định theo Thông tư 22/2021/TT-BGDĐT (Thường xuyên `×1`, Giữa kỳ `×2`, Cuối kỳ `×3`; HK1 `×1`, HK2 `×2`), có thể tự chỉnh trong mục **Cài đặt**.
* **Thêm/bớt cột điểm:** Dễ dàng thêm hoặc xóa các cột điểm thường xuyên (tối đa 8 cột/môn).
* **Gợi ý mục tiêu:** Tự động tính toán điểm tối thiểu cần đạt ở bài giữa kỳ/cuối kỳ để đạt điểm trung bình mong muốn.
* **Hỗ trợ 2 kiểu xếp loại:** *Giỏi / Khá / Trung bình / Yếu / Kém* hoặc *Tốt / Khá / Đạt / Chưa đạt*.
* **Biểu đồ so sánh:** Trực quan hóa điểm số và xếp hạng phần trăm giữa các môn học.

### 2. Chế độ Sinh viên (`sinh-vien.html`)

* **Quản lý theo học kỳ:** Thêm, đổi tên, xóa các học kỳ và theo dõi **GPA tích lũy** tổng quan.
* **Nhập điểm linh hoạt:** Hỗ trợ nhập cả **điểm hệ 10** (ví dụ `8.5`) lẫn **điểm chữ** (ví dụ `A`, `B+`).
* **Quy đổi thang 4 tùy chỉnh:** Bảng quy đổi mặc định theo chuẩn phổ biến, cho phép thêm/sửa/xóa mốc điểm theo quy chế từng trường.
* **Xử lý học lại / cải thiện:** Tự động lọc các môn trùng tên để tính GPA tích lũy theo *lần điểm cao nhất* hoặc *lần học cuối*.
* **Dự báo GPA:** Tính toán GPA trung bình cần đạt cho số tín chỉ còn lại để chạm mốc mục tiêu (Khá, Giỏi, Xuất sắc...).
* **Biểu đồ xu hướng:** Vẽ đường biểu diễn GPA học kỳ và GPA tích lũy qua từng kỳ.

### 3. Tính năng chung

* **Thông tin cá nhân:** Nhập **Họ và tên, Mã sinh viên, Lớp, Tên trường** (tự động hiển thị trên tất cả các tab và đưa vào tiêu đề file Excel khi xuất).
* **Xếp hạng tỉ lệ phần trăm:** Hiển thị vị trí điểm số trên thang từ `1%` đến `100%` kèm nhãn xếp hạng.
* **Nhập nhanh từ bảng tính:** Dán dữ liệu trực tiếp từ Excel hoặc Google Sheets (hỗ trợ phân cách bằng Tab, dấu phẩy, dấu chấm phẩy).
* **Xuất Excel (`.xlsx`) chuẩn đẹp:** Tạo trực tiếp file Excel với định dạng màu sắc, viền kẻ, căn lề số thập phân đồng nhất và dòng tổng kết nổi bật.
* **Sao chép nhanh (TSV):** Chọn dấu thập phân `,` (Excel tiếng Việt) hoặc `.` khi copy bảng điểm.
* **Giao diện Sáng / Tối:** Tự động chuyển đổi theme và lưu lại lựa chọn của người dùng.
* **Dữ liệu mẫu & Hoàn tác:** Có sẵn dữ liệu mẫu để xem thử và nút **Hoàn tác** khi lỡ xóa môn hoặc học kỳ.

---

## 📁 Cấu trúc thư mục

```text
sunedu-so-diem/
├── index.html        # Trang chủ chọn chế độ Học sinh / Sinh viên
├── hoc-sinh.html     # Giao diện tính điểm Học sinh
├── sinh-vien.html    # Giao diện tính GPA Sinh viên
├── style.css         # Giao diện, bố cục, biến màu & chế độ Sáng/Tối
├── app.js            # Xử lý DOM, trạng thái (localStorage), sự kiện & xuất/nhập
└── calc.js           # Lõi tính toán điểm, quy đổi GPA, xếp hạng % & tạo file .xlsx
```

---

## 🚀 Hướng dẫn sử dụng

1. Giải nén file `sunedu-so-diem.zip`.
2. Mở trực tiếp file `index.html` (hoặc `hoc-sinh.html` / `sinh-vien.html`) bằng trình duyệt web bất kỳ (Chrome, Edge, Safari, Firefox...).
3. Nhập thông tin cá nhân ở khung **Thông tin học sinh / sinh viên**.
4. Nhập điểm trực tiếp hoặc bấm nút **Dữ liệu** để dán bảng điểm từ Excel / Google Sheets.
5. Bấm **Tải tệp Excel (.xlsx)** để xuất bảng điểm hoàn chỉnh.

> **Lưu ý:** Dữ liệu được lưu cục bộ trên trình duyệt hiện tại của bạn. Nếu xóa lịch sử/dữ liệu duyệt web hoặc chuyển sang thiết bị khác, hãy xuất file Excel trước để sao lưu.

---

## 🛠️ Công nghệ sử dụng

* **HTML5 / CSS3** (Custom Properties, Responsive Layout, Dark/Light Theme)
* **Vanilla JavaScript (ES6+)** — Không phụ thuộc thư viện bên ngoài
* **OpenXML (`.xlsx`)** — Tự đóng gói cấu trúc XML và nén ZIP ngay trên trình duyệt để xuất file Excel thuần
