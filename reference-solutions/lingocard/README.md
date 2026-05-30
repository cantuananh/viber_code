# MÃ NGUỒN THAM KHẢO LINGOCARD (FLASHCARD HỌC TỪ VỰNG)

Thư mục này chứa mã nguồn tham khảo hoàn chỉnh cho dự án **LingoCard** (một trong 5 ý tưởng sản phẩm chuẩn hóa của khóa học Vibe Coding 101). Tài liệu này được thiết kế giúp Giảng viên đối chiếu logic hoặc làm phương án dự phòng khi học viên bị kẹt lỗi giao diện/lỗi logic phức tạp.

---

## 🚀 Hướng Dẫn Chạy Thử Nghiệm

Để chạy thử ứng dụng LingoCard, bạn chỉ cần copy các tệp nguồn đè vào thư mục dự án mẫu `starter-template`:

1. **Copy file logic**: 
   Sao chép tệp `App.tsx` trong thư mục này và ghi đè vào vị trí `starter-template/src/App.tsx`.
2. **Copy file thiết kế**: 
   Sao chép tệp `index.css` trong thư mục này và ghi đè vào vị trí `starter-template/src/index.css`.
3. **Khởi chạy môi trường**:
   - Mở cửa sổ dòng lệnh (Terminal) tại thư mục `starter-template/`.
   - Chạy lệnh `npm install` (nếu đây là lần đầu tiên mở dự án) để cài đặt các thư viện.
   - Chạy lệnh `npm run dev` để khởi động máy chủ thử nghiệm.
   - Click vào đường dẫn hiển thị ở Terminal (thường là `http://localhost:5173`) để trải nghiệm ứng dụng trên trình duyệt.

---

## 🛠️ Điểm Nhấn Kỹ Thuật Trong Mã Nguồn

* **Quản lý trạng thái (React State)**: Sử dụng Hook `useState` để lưu danh sách từ vựng dưới dạng mảng các đối tượng (Object Array). Trạng thái gồm ID, Từ tiếng Anh, Nghĩa tiếng Việt, trạng thái `learned` (Đã thuộc) và trạng thái lật thẻ `flipped`.
* **Hiệu ứng lật thẻ 3D mượt mà**: Giao diện thẻ được thiết kế bằng các thuộc tính CSS 3D hiện đại (`perspective`, `transform-style: preserve-3d` và `backface-visibility: hidden`). Khi click vào thẻ, React sẽ cập nhật trạng thái `flipped: true/false`, kích hoạt Class CSS xoay thẻ `180deg` cực kỳ mượt mà.
* **Bộ lọc thông minh (Filters)**: Cho phép học viên lọc danh sách thẻ theo 3 chế độ: "Tất cả", "Chưa thuộc" và "Đã thuộc", giúp tối ưu hóa việc ôn tập từ vựng.
* **Form thêm từ mới**: Gồm các trường nhập dữ liệu có kiểm tra điều kiện (validation) cơ bản, ngăn chặn thêm từ trống hoặc lỗi ký tự trống.
* **Thiết kế cao cấp (Glassmorphism)**: Sử dụng các biến màu sắc, viền mờ ảo, hiệu ứng đổ bóng và bo góc thời thượng để cuốn hút học viên ngay từ cái nhìn đầu tiên.
