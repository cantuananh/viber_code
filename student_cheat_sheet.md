# TRANG TRA CỨU NHANH (STUDENT CHEAT SHEET) — VIBE CODING 101

Tài liệu bỏ túi giúp bạn tra cứu nhanh các phím tắt, mẫu prompt và nguyên tắc cốt lõi khi thực hành Vibe Coding cùng AI. Hãy mở sẵn tệp này trên màn hình khi làm bài tập!

---

## ⌨️ 1. BẢNG PHÍM TẮT CURSOR IDE THÔNG DỤNG

| Thao tác | Phím tắt trên macOS | Phím tắt trên Windows/Linux | Tác dụng |
| :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Cmd + L` | `Ctrl + L` | Mở khung chat với AI bên phải màn hình để hỏi hoặc code. |
| **Inline Edit (Sửa trực tiếp)** | `Cmd + K` | `Ctrl + K` | Bôi đen đoạn code cần sửa và nhấn tổ hợp phím để AI sửa ngay tại dòng đó. |
| **Nạp Context (Ngữ cảnh)** | Gõ `@` | Gõ `@` | Tag tên file, folder hoặc web để AI đọc dữ liệu chính xác. |
| **Chuyển chế độ Ask/Agent** | `Cmd + .` | `Ctrl + .` | Toggle nhanh giữa chế độ Ask (Hỏi đáp) và Agent (Tự động chạy/sửa). |
| **Xem toàn bộ file dự án** | `Cmd + P` | `Ctrl + P` | Tìm kiếm và mở nhanh các file trong dự án bằng cách gõ tên. |

---

## 🔄 2. SƠ ĐỒ VÒNG LẶP 5 BƯỚC (QUY TRÌNH PROMPT)

Khi làm một tính năng hay sửa lỗi, hãy lặp lại vòng tròn sau:

```
[Bước 1: Ý TƯỞNG] ──> [Bước 2: PROMPT ĐẦU TIÊN] ──> [Bước 3: TRẢI NGHIỆM THỬ]
      ^                                                      │
      │                                                      v
[Bước 5: DUYỆT / HOÀN THÀNH] <── [Bước 4: PROMPT SỬA LỖI] ◄───┘
```

1. **Ý tưởng**: Xác định giao diện có gì, nút bấm gì, bấm vào thì ra cái gì.
2. **Prompt đầu tiên**: Mô tả cho AI sinh ra bản dựng thô đầu tiên.
3. **Trải nghiệm thử**: Tự tay click, nhập thử trên web để tìm điểm lỗi/điểm chưa đẹp.
4. **Prompt sửa lỗi**: Chỉ ra điểm chưa đúng (hoặc dán lỗi console) để AI sửa từng chút một.
5. **Duyệt**: Thấy chạy đúng như ý $\rightarrow$ Chuyển sang tính năng tiếp theo.

---

## 💬 3. MẪU PROMPT CHUẨN (COPY & PASTE)

### ✍️ Lớp 1: Khởi tạo & Viết Đặc tả (PRD)
Dùng khi bạn có ý tưởng nhưng chưa biết bắt đầu thế nào:
> *"Tôi muốn làm một ứng dụng `[Tên ứng dụng, ví dụ: Nhật ký tâm trạng]`. Chức năng chính gồm: `[Chức năng 1, ví dụ: Chọn emoji]` và `[Chức năng 2, ví dụ: Viết ghi chú]`. Hãy viết cho tôi một bản mô tả PRD ngắn gọn bằng tiếng Việt dưới dạng Markdown và đề xuất cấu trúc giao diện phù hợp."*

### 📋 Lớp 2: Lập kế hoạch (Plan Mode)
Luôn yêu cầu AI lên kế hoạch trước khi code (tránh AI tự ý sửa phá cấu trúc):
> *"Hãy đọc file `@PRD.md` này và lập kế hoạch (Implementation Plan) chi tiết. Hãy chỉ ra bạn định sửa những file nào và thêm những component nào. **Chờ tôi duyệt kế hoạch, không được tự ý sửa file ngay**."*

### 📁 Lớp 3: Nạp Context (Cung cấp ngữ cảnh)
Khi muốn AI chỉnh sửa hoặc tham chiếu một file cụ thể:
> *"Hãy đọc file `@App.tsx` và `@index.css` để hiểu cấu trúc hiện tại. Sau đó, chèn thêm nút Reset dữ liệu vào ngay bên dưới nút Submit. Hãy giữ nguyên các class CSS glassmorphism có sẵn."*

### 🛠️ Lớp 4: Sửa lỗi (Fixing Bug)
Khi chạy thử bị lỗi màn hình trắng hoặc nút bấm không hoạt động:
> *"Ứng dụng đang gặp lỗi: `[Mô tả lỗi, ví dụ: Nút Reset bấm vào không reset được số đếm về 0]`. Đây là thông báo lỗi trên Console trình duyệt: `[Dán dòng chữ màu đỏ ở F12 Console vào đây]`. Hãy đọc các file liên quan và sửa lại logic này."*

---

## 🏆 4. BA NGUYÊN TẮC VÀNG ĐỂ VIBE THÀNH CÔNG

* **Nguyên tắc 1: Không chấp nhận mù quáng (Đọc Diff trước khi Accept)**
  Khi AI viết code xong, luôn bấm vào để xem phần code thay đổi (màu xanh/đỏ). Nếu AI lỡ tay xóa mất tính năng cũ $\rightarrow$ Nhấn nút **Reject (Từ chối)** ngay và bắt đầu prompt lại yêu cầu AI bảo toàn code cũ.
* **Nguyên tắc 2: Nút "Hủy thay đổi" (Git Discard) là cứu cánh**
  Nếu AI sửa lòng vòng làm ứng dụng lỗi nặng hơn lúc đầu $\rightarrow$ Hãy mở tab **Source Control (biểu tượng nhánh cây bên trái)** và bấm nút **Discard Changes (Mũi tên xoay ngược)** ở các file bị hỏng để đưa dự án về trạng thái chạy được gần nhất. Không cố gắng prompt tiếp trên code đã nát.
* **Nguyên tắc 3: Dữ liệu tạm thời (In-memory State) là bạn tốt**
  Hãy nhớ rằng dữ liệu sẽ mất khi bạn tải lại trang (reload). Đừng cố cài đặt Database hay lưu file phức tạp. Tập trung 100% vào việc hoàn thiện logic giao diện và các nút bấm tương tác.
