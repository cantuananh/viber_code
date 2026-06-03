# TRANG TRA CỨU NHANH (STUDENT CHEAT SHEET) — VIBE CODING 101

Tài liệu bỏ túi giúp bạn tra cứu nhanh các phím tắt, mẫu prompt và nguyên tắc cốt lõi khi thực hành Vibe Coding với Cursor IDE và các công cụ AI.

---

## ⌨️ 1. BẢNG PHÍM TẮT CURSOR IDE CỐT LÕI

| Thao tác | Phím tắt macOS | Phím tắt Windows/Linux | Tác dụng | Chế độ khuyên dùng |
| :--- | :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Cmd + L` | `Ctrl + L` | Khung chat với AI bên phải để hỏi đáp hoặc viết code. | **Ask Mode** (Hỏi đáp, giải thích) |
| **Sửa code tại dòng** | `Cmd + K` | `Ctrl + K` | Bôi đen đoạn code cần sửa và yêu cầu AI sửa trực tiếp tại chỗ. | Sửa lỗi nhỏ / Thêm chú thích |
| **Mở Composer** | `Cmd + I` | `Ctrl + I` | Khung Agent Mode thông minh sửa đổi đồng loạt nhiều file. | **Agent Mode** (Thực thi) |
| **Nạp Context (Ngữ cảnh)** | Gõ `@` trong chat | Gõ `@` trong chat | Tag nhanh tệp tin (`@Files`), thư mục (`@Folders`), trang web (`@Web`). | Tất cả các chế độ |
| **Mở File nhanh** | `Cmd + P` | `Ctrl + P` | Tìm kiếm và mở nhanh các file trong dự án bằng cách gõ tên. | Tiết kiệm thời gian tìm file |
| **Đọc lỗi Console** | `Cmd + Option + I` | `Ctrl + Shift + I` | Mở tab Inspect F12 của Chrome, chọn tab **Console** xem lỗi đỏ. | Chẩn đoán lỗi trình duyệt |

---

## 💬 2. CÁC MẪU PROMPT PHÙ HỢP VỚI TỪNG BUỔI HỌC

### 🏫 Mẫu prompt cho Buổi 1: Vòng lặp 5 bước
*   **Prompt sinh giao diện thô ban đầu (Lovable / v0)**:
    > *"Hãy tạo một ứng dụng lật thẻ (flashcard) học từ vựng tiếng Anh tên là LingoCard. Giao diện tối giản, hiển thị danh sách các từ vựng đã thêm. Có một form nhập từ mới gồm ô Tiếng Anh và nghĩa Tiếng Việt. Khi click vào một thẻ thì lật thẻ để xem nghĩa."*
*   **Prompt lặp cải tiến giao diện & tính năng**:
    > *"Hãy bổ sung nút 'Đã thuộc' màu xanh lá vào dưới mỗi thẻ từ vựng. Khi người dùng click nút này, hãy đánh dấu thẻ từ vựng đó là đã thuộc và ẩn khỏi danh sách học tập mặc định."*

### 🏫 Mẫu prompt cho Buổi 2: Cursor IDE & Local Storage
*   **Prompt yêu cầu giải thích mã nguồn**:
    > *(Bôi đen đoạn code cần giải thích)* bấm `Cmd/Ctrl + L` và nhập:
    > *"Hãy giải thích hoạt động của đoạn mã này bằng tiếng Việt ngắn gọn, dễ hiểu cho người mới."*
*   **Prompt sửa lỗi từ Chrome Console**:
    > *(Copy dòng chữ báo lỗi màu đỏ từ Chrome Inspect Console)* bấm `Cmd/Ctrl + L` và nhập:
    > *"Trình duyệt báo lỗi này: [dán lỗi]. Hãy đọc file `@App.tsx` và đề xuất phương án sửa lỗi."*
*   **Prompt cấu hình lưu dữ liệu Local Storage (Composer)**:
    > *"Hãy sửa logic lưu trữ dữ liệu trong `@App.tsx`. Chuyển đổi toàn bộ việc lưu trữ danh sách từ vựng từ bộ nhớ React State thông thường sang lưu dữ liệu vào Local Storage của trình duyệt. Đảm bảo khi người dùng F5 reload lại trang, dữ liệu đã thêm không bị mất."*

### 🏫 Mẫu prompt cho Buổi 3: Workflow 4 lớp chuyên nghiệp
*   **Prompt yêu cầu AI lập kế hoạch trước khi code (Plan Mode)**:
    > Nhập trong Composer (`Cmd/Ctrl + I`), nạp ngữ cảnh tệp PRD:
    > *"Hãy đọc tài liệu `@docs/PRD.md` mô tả tính năng bộ lọc từ vựng theo chữ cái. Đề xuất kế hoạch triển khai từng bước (Implementation Plan). Hãy chỉ rõ các file cần tạo mới hoặc sửa đổi. ĐỪNG sinh code ngay lập tức, hãy đợi tôi phê duyệt kế hoạch."*
*   **Prompt thiết lập bộ nhớ dài hạn (CLAUDE.md)**:
    > *"Hãy đọc cấu trúc thư mục hiện tại của dự án này và viết tệp cấu hình `@CLAUDE.md` ở thư mục gốc. Ghi rõ các lệnh khởi chạy dự án (`npm run dev`), quy chuẩn CSS/Styling đang dùng, và cấu trúc thư mục chính để hướng dẫn các AI Agent sau này đọc hiểu nhanh."*

---

## 🏆 3. BA NGUYÊN TẮC VÀNG ĐỂ VIBE CODE THÀNH CÔNG

### 🌟 Nguyên tắc 1: Không bao giờ bấm "Accept All" mù quáng
AI rất giỏi phác thảo cấu trúc lớn nhưng hay mắc các lỗi chi tiết ngớ ngẩn (sai tên biến, sai cấu trúc imports). Luôn cuộn qua màn hình so sánh **Diff** của Cursor để xem các dòng chữ màu đỏ (code cũ bị xóa) và xanh lá (code mới thêm) trước khi bấm **Accept**.

### 🌟 Nguyên tắc 2: Rollback (Khôi phục) là phao cứu sinh
Khi AI đi vào vòng lặp lỗi (sửa lỗi này đẻ ra lỗi khác làm crash ứng dụng): **DỪNG LẠI NGAY LẬP TỨC** nếu đã thử 3 lần không thành công.
*   Mở tab **Source Control** (bên trái Cursor).
*   Xem danh sách các file bị chỉnh sửa. Di chuột vào file bị sửa hỏng, chọn biểu tượng mũi tên xoay ngược (**Discard Changes**) để khôi phục trạng thái chạy tốt gần nhất.
*   *Tuyệt đối không cố gắng prompt sửa tiếp trên đống code đã bị hỏng.*

### 🌟 Nguyên tắc 3: Lập kế hoạch trước khi viết code
Để AI lập kế hoạch (Plan) trước khi bắt tay vào sửa code. Việc rà soát kế hoạch của AI giúp loại bỏ 80% lỗi lạc hướng và sửa nhầm file của AI Agent.

---

## 🤖 4. PHƯƠNG PHÁP PROMPT NÂNG CAO CHO HỌC VIÊN

### 🧐 Kỹ thuật phỏng vấn ngược "Grill-Me"
Trước khi bắt đầu một tính năng lớn hoặc phức tạp, hãy sử dụng prompt này để bắt AI phỏng vấn ngược lại nhằm làm rõ nghiệp vụ:
> *"Tôi muốn xây dựng tính năng [tên tính năng]. Hãy đóng vai trò là một Kỹ sư phần mềm cao cấp, sử dụng kỹ thuật 'Grill-me' để hỏi tôi một loạt câu hỏi nhằm làm rõ các điểm mơ hồ về mặt logic, nghiệp vụ và giao diện. Hãy hỏi từng câu một và TUYỆT ĐỐI không viết code ngay cho đến khi tôi trả lời hết các câu hỏi của bạn."*

### 📝 Prompt mẫu phỏng vấn BA/PM/Architect làm rõ yêu cầu
Để AI phỏng vấn bạn và tự động xây dựng bộ tài liệu PRD, User Persona, User Flow, Wireframe, Database, API, Design System và roadmap chi tiết:
> Xem chi tiết và sao chép mẫu tại: [prompt_mau_ba.md](file:///Users/wanbi/Vibe-Coding-101/prompt_mau_ba.md)

### 🧱 Cấu trúc prompt chịu lực (Load-bearing Prompts)
Thiết kế prompt theo cấu trúc 4 phần chuẩn để AI sinh code chính xác:
1.  **Role (Vai trò)**: *"Bạn là chuyên gia lập trình Frontend..."*
2.  **Context (Ngữ cảnh)**: *"Tôi đang phát triển dự án React. Hãy tham chiếu file `@App.tsx` và tài liệu PRD tại `@docs/PRD.md`..."*
3.  **Objective & Constraints (Mục tiêu & Ràng buộc)**: *"Hãy tích hợp thêm tính năng lọc từ đã thuộc. Lưu ý không được làm thay đổi cấu trúc của Local Storage hiện tại..."*
4.  **Output Format (Định dạng đầu ra)**: *"Chỉ hiển thị vùng code cần thay đổi dưới dạng Diff hoặc khối code hoàn chỉnh, kèm giải thích ngắn."*
