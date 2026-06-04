# HƯỚNG DẪN GIẢNG DẠY CHO MENTOR (TEACHER NOTES) — VIBE CODING 101

Tài liệu này hỗ trợ các Mentor/Giảng viên điều phối lớp học **Vibe Coding 101** của CodeGym, cung cấp các kịch bản demo trực quan trên lớp, hướng dẫn giám sát hoạt động Lab của học viên và quy trình thu thập sản phẩm đầu ra cho Media Team.

---

## 🏫 BUỔI 1: VIBE CODING CẤP 1 - TỪ Ý TƯỞNG ĐẾN SẢN PHẨM ĐẦU TIÊN

### 1. Kịch bản Đứng lớp & Demo của Giảng viên (25 phút)
*   **Mục tiêu**: Giúp học viên xóa bỏ tư duy lập trình truyền thống, hiểu rõ vòng lặp 5 bước của Vibe Coding.
*   **Hoạt động chính**:
    *   **Thảo luận**: Chia sẻ về các anti-pattern (hiểu lầm): *"AI có thể viết toàn bộ ứng dụng lớn chỉ bằng một dòng prompt không?"*. Giải thích tại sao học viên hay bị lỗi và nản chí.
    *   **Giới thiệu**: Định nghĩa Vibe Coding và vòng lặp 5 bước (Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp).
    *   **Kịch bản Live Demo**:
        1.  Mở công cụ Lovable.dev hoặc v0.dev trực tiếp trên máy chiếu.
        2.  Nhập prompt tiếng Việt đơn giản tạo ứng dụng cá nhân (ví dụ: ứng dụng đếm giờ Pomodoro).
        3.  AI sinh giao diện thô ➔ GV bấm chạy thử (Kiểm thử).
        4.  GV viết tiếp prompt lần 2 để bổ sung tính năng (ví dụ: nút Reset giờ và thay đổi âm thanh khi hết giờ) ➔ Trình bày cách lặp liên tục thay vì cố gắng hoàn thiện trong 1 câu prompt.
        5.  Trang trí CSS bằng prompt lần 3 (Gam màu Dark Mode, các góc bo tròn mềm mại).

### 2. Giám sát hoạt động Lab của Học viên (60 phút)
*   Mentor hướng dẫn học viên lựa chọn 1 đề bài thực hành cá nhân hữu ích (LingoCard học từ vựng, Habit Tracker theo dõi thói quen, hoặc Pomodoro quản lý thời gian).
*   Đảm bảo học viên viết prompt bằng tiếng Việt rõ ràng, chia nhỏ yêu cầu, không copy paste mã nguồn phức tạp.
*   **Mentor Check**: Đi quanh lớp học để kiểm tra xem có học viên nào bị kẹt vì viết prompt quá phức tạp ngay từ đầu không. Hướng dẫn các em chia nhỏ từng nút bấm để prompt dần dần.

### 3. Sản phẩm cần thu thập & Đánh giá (15 phút)
*   **Mốc sản phẩm**: Link chạy thử ứng dụng cá nhân đầu tay hoạt động cơ bản trên trình duyệt.
*   **Hỗ trợ Media**: Mentor chụp ảnh màn hình các sản phẩm đẹp nhất của lớp kèm tên học viên và gửi về nhóm truyền thông.

---

## 🏫 BUỔI 2: VIBE CODING CẤP 2 - WORKFLOW CHUYÊN NGHIỆP VỚI IDE

### 1. Kịch bản Đứng lớp & Demo của Giảng viên (25 phút)
*   **Mục tiêu**: Hướng dẫn học viên làm chủ Cursor IDE và tích hợp lưu trữ Local Storage.
*   **Kịch bản Live Demo**:
    *   Mở Cursor IDE rỗng, demo kéo thả thư mục dự án vào Cursor.
    *   **Demo 3 tình huống với Cursor**:
        1.  *Thêm tính năng*: Nhấp `Cmd/Ctrl + I` (Composer), chuyển sang chế độ Agent, yêu cầu AI viết thêm một nút bấm hiển thị thông tin tác giả.
        2.  *Sửa lỗi*: Mở Inspect Console trên Chrome, tạo ra một lỗi nhỏ (ví dụ: gọi sai tên biến). Trình chiếu lỗi đỏ, copy lỗi dán vào Cursor Chat panel (`Cmd/Ctrl + L`) và gõ: *"Lỗi này là gì và sửa thế nào?"* để AI sửa lỗi.
        3.  *Giải thích code*: Bôi đen đoạn mã JavaScript vừa sinh ra, bấm `Cmd/Ctrl + L` yêu cầu AI giải thích cấu trúc mã nguồn.
    *   **Demo tích hợp Local Storage**:
        *   GV mở Composer (`Cmd/Ctrl + I`), sử dụng tag `@App.tsx` nạp file code chính.
        *   Prompt: *"Hãy sửa code để lưu toàn bộ dữ liệu người dùng nhập vào Local Storage của trình duyệt. Đảm bảo F5 không mất dữ liệu."*
        *   GV tải lại trang web trước lớp học để chứng minh dữ liệu vẫn được lưu lại bền vững.

### 2. Giám sát hoạt động Lab của Học viên (60 phút)
*   Mentor hỗ trợ kỹ thuật cài đặt Cursor IDE trên máy tính cá nhân của học viên.
*   Đảm bảo học viên làm đúng 3 bài thực hành với Cursor và tích hợp thành công Local Storage vào dự án cá nhân của mình.
*   **Mentor Check**: Kiểm tra xem học viên có biết cách mở Inspect Console để tìm dòng chữ màu đỏ báo lỗi hay không. Đây là kỹ năng tự chẩn đoán quan trọng nhất.

### 3. Sản phẩm cần thu thập & Đánh giá (15 phút)
*   **Mốc sản phẩm**: Link chạy thử ứng dụng có tính năng lưu dữ liệu Local Storage bền vững.

---

## 🏫 BUỔI 3: VIBE CODING CẤP 3 - TƯ DUY SẢN PHẨM CHUYÊN NGHIỆP

### 1. Kịch bản Đứng lớp & Demo của Giảng viên (30 phút)
*   **Mục tiêu**: Nâng cao tính kỷ luật thông qua Workflow 4 lớp (PRD ➔ Plan ➔ Context ➔ Review & Iterate).
*   **Kịch bản Live Demo**:
    *   **Lớp 1 (PRD)**: GV tạo file `/docs/PRD.md` mô tả tính năng mới (ví dụ: tính năng bộ lọc danh sách từ vựng theo chữ cái).
    *   **Lớp 2 (Plan)**: GV mở Composer, nạp `@docs/PRD.md` ở chế độ **Plan Mode** và yêu cầu đề xuất kế hoạch thực thi chi tiết. GV review kế hoạch trước lớp.
    *   **Lớp 3 (Context)**: GV tạo file `CLAUDE.md` quy định Styling (ví dụ: *"Luôn sử dụng CSS nội tuyến, không sử dụng thư viện ngoài"*).
    *   **Lớp 4 (Review & Rollback)**: GV chạy Composer chế độ Agent để code. GV demo cố ý prompt sai làm hỏng app ➔ Hướng dẫn học viên không tiếp tục sửa lỗi mà mở tab Source Control, bấm **Discard Changes** để rollback mã nguồn về trạng thái chạy tốt gần nhất.

### 2. Giám sát hoạt động Lab của Học viên (55 phút)
*   Học viên tự viết một PRD ngắn cho tính năng bổ sung của ứng dụng tốt nghiệp.
*   Thực hiện đúng quy trình nạp PRD lập kế hoạch trước khi code, tạo file `CLAUDE.md` và kiểm soát phiên bản qua Git Discard Changes.
*   **Mentor Check**: Yêu cầu học viên mở file `CLAUDE.md` và xem lịch sử Git của dự án để đảm bảo các em đã hiểu quy trình 4 lớp.

### 3. Sản phẩm cần thu thập & Đánh giá (35 phút)
*   **Thuyết trình**: Học viên demo sản phẩm tốt nghiệp chạy mượt mà trước lớp, giải thích quy trình kiểm soát AI mà mình đã áp dụng.
*   **Mốc sản phẩm**: Hồ sơ dự án tốt nghiệp (mã nguồn sạch, tài liệu PRD, `CLAUDE.md`, lịch sử Git sạch sẽ).
*   Mentor đánh giá xếp loại đạt/xuất sắc cho từng dự án dựa trên rubric.
