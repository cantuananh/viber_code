# Vibe Coding 101 - Glossary of Terms

Tài liệu này lưu trữ các thuật ngữ chuẩn và ranh giới định nghĩa được thống nhất cho khóa học Vibe Coding 101.

---

## Glossary (Thuật ngữ)

### Lưu dữ liệu & Trạng thái (Data Persistence & State Management)
*   **Trọng tâm cốt lõi (Khóa 3 buổi):** Lưu trữ tạm thời (In-memory State) và Bộ nhớ trình duyệt (Local Storage) trên Frontend ở Buổi 1 & 2. Nâng cấp lên lưu trữ đám mây qua **Supabase Cloud Database & Auth** ở Buổi 3 để lưu trữ thực tế và quản lý đăng nhập bảo mật.
*   **Yêu cầu tốt nghiệp:** Để tối ưu hóa tỷ lệ hoàn thành dự án của người mới bắt đầu (không bị nghẽn bởi các sự cố tài khoản hay đường truyền), ứng dụng chạy in-memory/local storage là đủ điều kiện xếp loại **ĐẠT**. Hoàn thiện tích hợp Supabase DB & Auth sẽ đạt xếp loại **XUẤT SẮC**.

### Supabase & Cloud Backend
Nền tảng Backend-as-a-Service (BaaS) cung cấp cơ sở dữ liệu PostgreSQL đám mây và hệ thống xác thực người dùng (Auth) có sẵn qua API, giúp Vibe Coders dễ dàng kết nối ứng dụng Frontend mà không cần tự lập trình hệ thống máy chủ Backend phức tạp từ đầu.

### SQL Script ăn sẵn (Database Script)
Đoạn mã truy vấn SQL được cung cấp sẵn để chạy trực tiếp trên Supabase SQL Editor, giúp tự động tạo nhanh cấu trúc bảng dữ liệu (như bảng `cards` cho dự án LingoCard) và thiết lập chính sách Row Level Security (RLS) cho phép đọc/ghi dữ liệu công khai, tiết kiệm thời gian thiết kế cơ sở dữ liệu trên lớp.

### Vibe Coding (Vibe Code)
Mô hình phát triển phần mềm bằng ngôn ngữ tự nhiên, trong đó con người đóng vai trò là Nhà thiết kế, Người điều phối và Người kiểm duyệt (Orchestrator, Architect, Reviewer), còn các AI Agent (như Cursor, v0, Lovable) đóng vai trò là Người thực thi (Executor). Con người tập trung vào việc mô tả ý tưởng, thiết lập ngữ cảnh và kiểm soát chất lượng code thay vì viết code thủ công.

### AI Agent Squad
Mô hình làm việc phối hợp nhiều công cụ AI khác nhau cho từng công đoạn chuyên biệt trong dự án. Ví dụ: Dùng kỹ năng `/to-prd` (mattpocock/skills) để lên tài liệu yêu cầu, kỹ năng `/to-issues` để phân rã task thành các issue nhỏ, Excalidraw MCP để vẽ wireframe, v0/Lovable để làm giao diện (UX/UI Designer), và Cursor để lập trình logic và tinh chỉnh cấu trúc dự án (Developer).

### Đánh giá đầu vào (Entrance Placement Test)
Bài khảo sát đánh giá năng lực cơ bản của học viên trước khóa học, tập trung vào khả năng sử dụng máy tính cơ bản, tư duy logic, mức độ quen thuộc với các chatbot AI và độ tự tin khi làm theo hướng dẫn. Bài kiểm tra hoàn toàn không yêu cầu kiến thức lập trình hay thuật toán.

### Sản phẩm cá nhân (Personal Project / Lab Projects)
*   **Dự án cốt lõi (Khóa 3 buổi):** Ứng dụng tương tác chạy hoàn toàn trên trình duyệt sử dụng Client-side State / Local Storage (ví dụ: LingoCard - học từ vựng, Pomodoro Focus - đếm giờ tập trung, Habit Tracker - theo dõi thói quen).
*   **Dự án Quà tặng mở rộng (E-learning 10 phần):**
    1. Ứng dụng/biểu đồ báo cáo đơn giản (Canva Code).
    2. Ứng dụng học tiếng Anh phong cách Duolingo chạy PWA di động (Google Stitch & Studio).
    3. AI Storyboard / Comic AI (Nano Banana).
    4. Hệ thống Mini CMS quản trị Landing Page kết nối cơ sở dữ liệu (v0 + Supabase).

### Khôi phục mã nguồn (Git Rollback & Revert Version)
Hành động hủy bỏ các chỉnh sửa bị lỗi hoặc không mong muốn do AI tạo ra để đưa dự án về trạng thái ổn định gần nhất. Trong khóa học này, việc khôi phục được thực hiện qua giao diện Git UI (nút Discard Changes trong Cursor) hoặc tính năng History/Version của các nền tảng no-code như v0 và Lovable.

### Đặc tả sản phẩm ngắn (Mini PRD)
Tài liệu mô tả ngắn gọn về tính năng, mục tiêu và giao diện của sản phẩm được viết bằng tiếng Việt tự nhiên, sử dụng kỹ năng `/to-prd` từ bộ `mattpocock/skills` để AI tự động cấu trúc, làm cơ sở đầu vào giúp AI hiểu rõ ngữ cảnh thiết kế. Tài liệu này có thể lưu trong thư mục `/docs` dưới dạng một file duy nhất (ví dụ: `/docs/PRD.md`) hoặc chia nhỏ thành nhiều file PRD theo từng tính năng (ví dụ: `/docs/prd-auth.md`, `/docs/prd-cms.md`) để làm ngữ cảnh tham chiếu tối ưu cho AI Agent.

### User Story (Câu chuyện Người dùng)
Mô tả ngắn gọn về một tính năng sản phẩm từ góc nhìn và mong muốn của người dùng cuối. Trong Vibe Coding, User Story giúp con người đặc tả chính xác nghiệp vụ mà không cần sa đà vào chi tiết kỹ thuật. Cấu trúc chuẩn: *"Là một [vai trò], tôi muốn [hành động] để [lợi ích/giá trị]"*. Ví dụ: *"Là một người học tiếng Anh, tôi muốn lật thẻ flashcard để xem nghĩa tiếng Việt của từ vựng."*

### Phân rã Task (Task Decomposition / Issue Slicing)
Phương pháp phân tách tài liệu PRD lớn hoặc các tính năng phức tạp thành các phần việc nhỏ hơn (Issue) độc lập và chạy được từ đầu đến cuối (dạng lát cắt dọc - Tracer Bullets hoặc Vertical Slices). Trong Vibe Coding, việc phân rã được thực hiện tự động qua kỹ năng `/to-issues` (từ bộ `mattpocock/skills`), giúp AI Agent giải quyết từng bài toán nhỏ một cách chính xác mà không bị tràn ngữ cảnh, lấy cảm hứng từ cấu trúc các dự án challenge mẫu.
