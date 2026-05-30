# Vibe Coding 101 Starter Project - Hướng Dẫn Phát Triển

Tài liệu này đóng vai trò là bộ nhớ dài hạn của dự án. AI Agent cần đọc file này trước tiên ở mỗi phiên làm việc để hiểu cấu trúc và quy tắc dự án.

---

## 🛠️ Lệnh Thường Dùng (Commands)

* **Chạy môi trường phát triển**: `npm run dev`
* **Biên dịch dự án**: `npm run build`
* **Kiểm tra định dạng (Lint)**: `npm run lint`

---

## 📁 Cấu Trúc Thư Mục Chính (Folder Structure)

* `src/components/`: Chứa các Component giao diện dùng chung.
* `src/App.tsx`: Component giao diện chính của ứng dụng.
* `src/main.tsx`: File khởi tạo và kết nối ReactDOM.
* `src/index.css`: File thiết kế hệ thống giao diện, chứa các biến màu sắc và layout glassmorphism.

---

## 📝 Quy Tắc Viết Code (Coding Guidelines)

* **Ngôn ngữ**: Sử dụng TypeScript nghiêm ngặt, luôn khai báo kiểu dữ liệu rõ ràng.
* **Mỹ thuật & Giao diện**:
  * Sử dụng hệ thống biến màu sắc và các class CSS định nghĩa sẵn trong `src/index.css`.
  * Không tự ý cài đặt thêm thư viện CSS (như Tailwind) trừ khi được người dùng yêu cầu rõ ràng.
  * Giữ giao diện theo thiết kế hiện đại, tối giản (dark mode, glassmorphism).
* **Lưu trữ dữ liệu (State)**:
  * Sử dụng cơ chế In-memory state (`useState`, `useContext`) để quản lý dữ liệu. Không dùng LocalStorage/Database.
* **Quy trình Sửa đổi**:
  * Luôn tạo **Implementation Plan** trước khi chỉnh sửa file.
  * Chỉ sửa đổi tối thiểu và chính xác khu vực cần thay đổi.
