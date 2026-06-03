# CẨM NANG HỌC VIÊN (STUDENT HANDBOOK) — VIBE CODING 101

Chào mừng bạn đến với khóa học **Vibe Coding 101** của CodeGym! Cuốn cẩm nang này là tài liệu hướng dẫn học tập và thực hành, giúp bạn từng bước làm chủ Cursor IDE và quy trình Vibe Coding chuyên nghiệp để tự tin xây dựng các ứng dụng cá nhân chạy thực tế.

---

## ⚡ BẢNG TRA CỨU NHANH PHÍM TẮT CURSOR IDE

Hãy ghi nhớ các phím tắt cốt lõi dưới đây để tối ưu tốc độ tương tác với AI Agent:

| Thao tác | Phím tắt Windows | Phím tắt macOS | Vai trò chính | Chế độ khuyên dùng |
| :--- | :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Ctrl + L` | `Cmd + L` | Hỏi đáp, giải thích lỗi, tìm hiểu code. | **Ask Mode** (Hỏi đáp) |
| **Sửa code tại chỗ** | `Ctrl + K` | `Cmd + K` | Bôi đen dòng code và yêu cầu sửa nhanh. | Sửa lỗi nhỏ / Thêm chú thích |
| **Mở Composer** | `Ctrl + I` | `Cmd + I` | Chế độ tác nhân đa file, tự động sửa đổi mã nguồn. | **Agent Mode** (Thực thi) |
| **Thêm Ngữ cảnh** | Nhập `@` trong chat | Nhập `@` trong chat | Nạp tệp tin (`@Files`), thư mục (`@Folders`), trang web (`@Web`). | Tất cả các chế độ |
| **Git Rollback** | Chọn `Discard Changes` | Chọn `Discard Changes` | Khôi phục tệp về trạng thái chạy tốt gần nhất (ở tab Source Control). | Cứu hộ khi AI sửa hỏng |

---

## 📅 CHI TIẾT 3 BUỔI HỌC VÀ HƯỚNG DẪN THỰC HÀNH LAB

```mermaid
graph TD
    B1[Buổi 1: Vibe Coding Cấp 1<br>Ý tưởng ➔ Sản phẩm thô] -->|Lab 1| L1[Áp dụng vòng lặp 5 bước<br>Build ứng dụng cá nhân đầu tay]
    B2[Buổi 2: Vibe Coding Cấp 2<br>Làm chủ Cursor & Local Storage] -->|Lab 2| L2[Cài Cursor, Giải quyết 3 tình huống<br>Build app lưu dữ liệu trình duyệt]
    B3[Buổi 3: Vibe Coding Cấp 3<br>Tư duy sản phẩm chuyên nghiệp] -->|Lab 3| L3[Áp dụng quy trình 4 lớp<br>Viết PRD, Plan Mode & CLAUDE.md]
```

###  Buổi 1 - Vibe Coding cấp 1: Từ ý tưởng đến sản phẩm đầu tiên

#### 🎯 Mục tiêu
Hiểu triết lý Vibe Coding (Người chỉ đạo ➔ AI thực thi), nắm vững vòng lặp 5 bước và tự build ứng dụng web cá nhân đầu tiên.

#### 📝 Hướng dẫn thực hành Lab
1.  **Chọn đề bài**: Chọn một đề bài thực hành cá nhân hữu ích (Đề bài 1: LingoCard học từ vựng, Đề bài 2: Habit Tracker theo dõi thói quen, hoặc Đề bài 3: Pomodoro quản lý thời gian).
2.  **Mô tả tính năng (Prompt)**: Viết yêu cầu bằng tiếng Việt tự nhiên rõ ràng.
    *   *Ví dụ*: *"Hãy tạo một ứng dụng lật thẻ (flashcard) học từ vựng tiếng Anh tên là LingoCard. Có ô nhập từ mới (English và nghĩa Tiếng Việt), danh sách các thẻ từ vựng hiển thị trực quan. Khi click vào thẻ thì lật mặt để xem nghĩa."*
3.  **Thực thi (Execute)**: Dán prompt vào công cụ sinh giao diện (v0.dev hoặc Lovable.dev) và để AI tự động xây dựng sản phẩm thô.
4.  **Kiểm thử (Test)**: Chạy thử ứng dụng trên môi trường preview, nhấn thử các nút bấm xem các chức năng hoạt động đúng không.
5.  **Lặp & Mở rộng (Iterate)**: Nhập tiếp prompt để bổ sung tính năng hoặc điều chỉnh giao diện.
    *   *Ví dụ prompt lần 2*: *"Hãy trang trí giao diện sang trọng hơn với gam màu Sleek Dark Mode. Thêm nút 'Đã thuộc' màu xanh lá để học viên đánh dấu từ vựng."*

#### 📸 Sản phẩm nộp cho Media (Buổi 1)
*   **01 Link chạy thử (Preview)** của ứng dụng cá nhân hoạt động tương tác thô trên trình duyệt.

---

### Buổi 2 - Vibe Coding cấp 2: Workflow chuyên nghiệp với IDE

#### 🎯 Mục tiêu
Cài đặt Cursor, làm chủ các tính năng của Cursor IDE (Chat panel, Composer, `@` context tags, Ask vs Agent mode) và tích hợp lưu trữ Local Storage cho ứng dụng.

#### 📝 Hướng dẫn thực hành Lab
1.  **Cài đặt Cursor**: Tải và cài đặt Cursor IDE trên máy tính. Mở thư mục dự án của bạn trong Cursor.
2.  **Thực hành 3 tình huống căn bản với Cursor**:
    *   **Thêm tính năng**: Dùng Composer (`Cmd/Ctrl + I` ở chế độ Agent) yêu cầu AI thêm một tính năng nhỏ (ví dụ: nút lọc danh sách thẻ đã thuộc).
    *   **Sửa lỗi**: Mở trình duyệt web ➔ Nhấp chuột phải chọn **Inspect** (Kiểm tra) ➔ tab **Console**. Nếu có dòng chữ màu đỏ báo lỗi, copy lỗi đó dán vào Cursor Chat (`Cmd/Ctrl + L`) để hỏi AI nguyên nhân và cách khắc phục.
    *   **Giải thích code**: Bôi đen một đoạn mã nguồn, bấm `Cmd/Ctrl + L` và gõ *"Hãy giải thích hoạt động của đoạn mã này bằng tiếng Việt ngắn gọn."*
3.  **Tích hợp lưu trữ dữ liệu (Local Storage)**:
    *   Sử dụng phím `@` để nạp file code chính (ví dụ `@App.tsx`) vào ngữ cảnh.
    *   Dùng Composer (`Cmd/Ctrl + I` chế độ Agent) viết prompt: *"Hãy sửa mã nguồn để lưu trữ danh sách từ vựng vào Local Storage của trình duyệt. Đảm bảo khi người dùng tải lại trang (F5), dữ liệu đã nhập không bị mất."*
    *   Kiểm thử: F5 trang web và xác nhận dữ liệu vẫn còn nguyên vẹn.

#### 📸 Sản phẩm nộp cho Media (Buổi 2)
*   **01 Link chạy thử ứng dụng** đã tích hợp tính năng lưu Local Storage bền vững.

---

### Buổi 3 - Vibe Coding cấp 3: Tư duy sản phẩm

#### 🎯 Mục tiêu
Nâng cấp tư duy từ "Vibe Code tự do" lên quy trình phát triển sản phẩm chuyên nghiệp bằng Workflow 4 lớp (PRD ➔ Plan ➔ Context ➔ Review & Iterate).

#### 📝 Hướng dẫn thực hành Lab
1.  **Lớp 1: PRD/Spec (Viết Đặc tả ngắn)**:
    *   Tạo file `PRD.md` nằm trong thư mục `/docs/PRD.md` của dự án.
    *   Viết đặc tả ngắn gọn mô tả tính năng muốn phát triển tiếp theo (ví dụ: tính năng tính điểm tiến độ học tập).
    *   *Mẹo*: Bạn có thể sử dụng prompt mẫu thiết kế sản phẩm để AI phỏng vấn bạn và hỗ trợ viết tài liệu PRD chuyên nghiệp tại: [prompt_mau_ba.md](file:///Users/wanbi/Vibe-Coding-101/prompt_mau_ba.md).
2.  **Lớp 2: Plan (Lập kế hoạch trước khi code)**:
    *   Mở Composer (`Cmd/Ctrl + I`), chuyển sang chế độ **Plan Mode** (nếu có) hoặc prompt: *"Hãy đọc tài liệu `@docs/PRD.md` và đề xuất kế hoạch thực hiện từng bước (Step-by-step plan) để thêm tính năng tính điểm. ĐỪNG sửa code vội, hãy trả lời bằng kế hoạch chi tiết trước."*
    *   Đọc và duyệt kế hoạch của AI. Khi đã đồng ý, chuyển sang bước tiếp theo.
3.  **Lớp 3: Context (Quản lý bối cảnh dài hạn)**:
    *   Tạo file `CLAUDE.md` ở thư mục gốc của dự án.
    *   Ghi vào file các chỉ dẫn quan trọng của dự án (ví dụ: lệnh khởi chạy dự án, phong cách viết CSS, các quy tắc đặt tên biến).
4.  **Lớp 4: Review & Iterate (Đọc soát và kiểm soát phiên bản)**:
    *   Chuyển Composer sang chế độ Agent, yêu cầu AI thực thi theo kế hoạch đã duyệt.
    *   Trước khi bấm **Accept**, hãy dùng tính năng so sánh file của Cursor để đọc soát (Review) xem AI sửa những gì.
    *   Nếu AI sửa làm hỏng ứng dụng hoặc đi lệch hướng quá 3 lần (Fix Loop), hãy dừng lại và bấm **Discard Changes** ở tab Source Control để rollback mã nguồn về trạng thái chạy tốt gần nhất.

#### 📸 Sản phẩm nộp cho Media (Buổi 3)
*   **01 Hồ sơ dự án (Project Portfolio)** hoàn chỉnh gồm: liên kết mã nguồn sạch, file `/docs/PRD.md`, file `CLAUDE.md` và lịch sử Git an toàn.

---

## 🚨 PHAO CỨU HỘ: QUY TRÌNH THOÁT KHỎI FIX LOOP CỦA AI

Khi prompt AI sửa lỗi mà ứng dụng phát sinh thêm lỗi mới hoặc giao diện bị hỏng nặng hơn:

1.  **DỪNG LẠI NGAY LẬP TỨC** nếu AI sửa lỗi không thành công sau **3 lần thử**.
2.  **Git Rollback (Discard Changes)**:
    *   Mở tab **Source Control** (biểu tượng nhánh cây ở lề bên trái của Cursor).
    *   Xem danh sách các file bị chỉnh sửa. Di chuột vào file bị sửa hỏng, click biểu tượng mũi tên xoay ngược (**Discard Changes**).
    *   Xác nhận khôi phục file. Trình duyệt của bạn sẽ hoạt động tốt trở lại như lúc chưa bị hỏng.
3.  **Điều chỉnh bối cảnh**: Xem lại tài liệu PRD hoặc tệp `CLAUDE.md`, nạp thêm file ngữ cảnh chuẩn xác hơn bằng tag `@` trước khi thử prompt lại một lần nữa.

---

## 🌐 TÀI NGUYÊN THAM KHẢO TOÀN CẦU

Hãy tìm hiểu sâu hơn các phương pháp Vibe Coding chuẩn quốc tế tại các kho lưu trữ sau:
*   **[Datawhale Easy-Vibe](https://github.com/datawhalechina/easy-vibe)**: Giáo trình Vibe Coding mã nguồn mở lớn nhất thế giới để tự học nâng cao.
*   **[Matt Pocock Skills](https://github.com/mattpocock/skills)**: Thư viện các kỹ năng điều phối Agent chuyên nghiệp giúp nâng cấp quy trình lập trình.
*   **[OpenSpec](https://openspec.dev/)**: Bộ hướng dẫn thiết kế đặc tả chuẩn cho phát triển ứng dụng bằng AI.
