# BẢN ĐỒ LỘ TRÌNH NĂNG LỰC ĐẦU RA (LEARNING OUTCOMES ROADMAP) — VIBE CODING 101

Tài liệu này xác định chi tiết lộ trình phát triển năng lực của học viên qua 3 buổi học chính khóa **Vibe Coding 101** của CodeGym. Lộ trình được chia làm 3 chặng tương ứng với 3 buổi học, mỗi chặng được cấu trúc theo 4 khía cạnh: **Hiểu biết (Understanding)**, **Kỹ năng công cụ (Tool Skill)**, **Kỹ năng quy trình (Workflow Skill)** và **Sản phẩm thực tế (Practical Output)**.

---

## 🗺️ TỔNG QUAN LỘ TRÌNH 3 CHẶNG NĂNG LỰC

```mermaid
graph TD
    Stage1[Chặng 1: Vibe Coding Cấp 1<br>Ý tưởng đến Sản phẩm đầu tiên] --> Stage2[Chặng 2: Vibe Coding Cấp 2<br>Workflow chuyên nghiệp với IDE]
    Stage2 --> Stage3[Chặng 3: Vibe Coding Cấp 3<br>Tư duy sản phẩm chuyên nghiệp]
```

---

## 📍 CHI TIẾT CÁC CHẶNG NĂNG LỰC ĐẦU RA

### CHẶNG 1: VIBE CODING CẤP 1 (Buổi 1)
*Trọng tâm: Phá vỡ tư duy lập trình truyền thống và làm quen với vòng lặp 5 bước của Vibe Coding.*

*   **Understanding (Hiểu biết)**:
    *   Hiểu bản chất của Vibe Coding: Con người đóng vai trò Kiến trúc sư/Người chỉ đạo (Orchestrator), AI đóng vai trò Thợ xây thực thi (Executor).
    *   Nhận diện các hiểu lầm và anti-pattern phổ biến (ví dụ: viết prompt quá dài "một phát ăn ngay", chấp nhận code lỗi liên tục).
    *   Nắm vững quy trình **Vòng lặp 5 bước của Vibe Coding**: Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp.
*   **Tool Skill (Kỹ năng công cụ)**:
    *   Biết cách lựa chọn công cụ phù hợp sơ bộ cho việc phát triển web/app thô (Lovable.dev, v0.dev, Claude, GPT-4o).
    *   Biết cách giao tiếp cơ bản với các chatbot AI bằng ngôn ngữ tự nhiên rõ ràng để sinh giao diện web.
*   **Workflow Skill (Kỹ năng quy trình)**:
    *   Biết cách triển khai từ một ý tưởng thô thành giao diện web tương tác cơ bản bằng prompt.
    *   Áp dụng kỹ năng "lặp" đúng nghĩa: tinh chỉnh, sửa đổi và mở rộng tính năng qua nhiều vòng prompt liên tiếp.
*   **Practical Output (Sản phẩm thực tế)**:
    *   **01 Ứng dụng cá nhân đầu tay** (như LingoCard học từ vựng, Habit Tracker, Pomodoro...) chạy tương tác thô trên trình duyệt.

---

### CHẶNG 2: VIBE CODING CẤP 2 (Buổi 2)
*Trọng tâm: Làm chủ môi trường lập trình tích hợp Cursor IDE và tích hợp lưu trữ dữ liệu tại chỗ.*

*   **Understanding (Hiểu biết)**:
    *   Hiểu bản đồ Vibe Coding: Phân biệt các tình huống Vibe Coding hoạt động cực kỳ hiệu quả và các tình huống rủi ro, khó khăn cần kiểm soát thủ công.
    *   Phân biệt rõ ràng vai trò của Cursor IDE, GitHub Copilot, Claude, v0 và Lovable.
    *   Hiểu sâu về sự khác biệt giữa hai chế độ làm việc của AI trong Cursor: **Ask Mode** (Hỏi đáp, giải thích) và **Agent Mode** (Trực tiếp viết và sửa code).
*   **Tool Skill (Kỹ năng công cụ)**:
    *   Sử dụng Cursor IDE thành thạo: Chat panel (`Cmd/Ctrl + L`), Composer/Agent mode (`Cmd/Ctrl + I`).
    *   Sử dụng thành thạo phím tắt Cursor và cơ chế ngữ cảnh **Context Tags (`@Files`, `@Folders`, `@Web`)** để cung cấp bối cảnh chuẩn xác cho AI, giảm thiểu hallucination (ảo tưởng).
    *   Biết cách mở trình duyệt Inspect, đọc lỗi Console (dòng chữ đỏ) và sao chép lỗi nạp cho AI để sửa lỗi.
*   **Workflow Skill (Kỹ năng quy trình)**:
    *   Làm chủ quy trình giải quyết 3 tình huống căn bản với Cursor: Thêm một tính năng nhỏ, Sửa một lỗi phát sinh và Yêu cầu AI giải thích cấu trúc code.
    *   Tích hợp lưu trữ dữ liệu bền vững phía trình duyệt (Local Storage) để dữ liệu của ứng dụng không bị biến mất khi F5 tải lại trang.
*   **Practical Output (Sản phẩm thực tế)**:
    *   **01 Ứng dụng năng suất (Productivity Tool)** hoạt động ổn định và lưu trữ dữ liệu cá nhân bền vững qua Local Storage của trình duyệt.

---

### CHẶNG 3: VIBE CODING CẤP 3 (Buổi 3)
*Trọng tâm: Xây dựng tư duy sản phẩm chuyên nghiệp bằng Workflow 4 lớp có kỷ luật và kiểm soát phiên bản.*

*   **Understanding (Hiểu biết)**:
    *   Hiểu rõ **Workflow 4 lớp chuyên nghiệp** của các lập trình viên chuyên nghiệp: PRD/Spec ➔ Plan ➔ Context ➔ Review & Iterate.
    *   Nắm rõ vị trí của bản thân trên bản đồ năng lực Vibe Coding và lộ trình tự học tiếp theo để nâng cấp lên các ứng dụng full-stack phức tạp.
*   **Tool Skill (Kỹ năng công cụ)**:
    *   Sử dụng thành thạo chế độ **Plan Mode** trong Cursor để lập kế hoạch trước khi code.
    *   Thiết lập và duy trì bộ nhớ dài hạn của dự án qua file **`CLAUDE.md`** hoặc **`Cursor Rules`** (chứa quy tắc code, lệnh dev, styling).
    *   Sử dụng Git/Source Control cơ bản (nút **Discard Changes** trong Cursor) để khôi phục mã nguồn, chống bẫy sửa lỗi vòng tròn (Fix Loop).
*   **Workflow Skill (Kỹ năng quy trình)**:
    *   **Viết đặc tả PRD ngắn gọn**: Tự viết tài liệu mô tả yêu cầu sản phẩm bằng ngôn ngữ tự nhiên làm đầu vào dẫn dắt AI.
    *   **Lập kế hoạch trước khi code**: Bắt AI lên kế hoạch cụ thể (Plan) và người học review kế hoạch đó trước khi cho phép AI thực thi sửa code.
    *   **Quản lý bộ nhớ**: Tạo file `CLAUDE.md` để ghi nhớ các quy tắc quan trọng của dự án.
    *   **Đọc soát & Quản lý phiên bản**: Review mã nguồn AI sinh ra trước khi Accept; biết cách Discard Changes để quay về phiên bản chạy tốt gần nhất khi AI sửa hỏng.
*   **Practical Output (Sản phẩm thực tế)**:
    *   **01 Hồ sơ dự án tốt nghiệp (Project Portfolio)** hoàn chỉnh gồm mã nguồn sạch có file PRD mô tả tính năng, file `CLAUDE.md`/`Cursor Rules` quản lý quy tắc và lịch sử commit/rollback Git rõ ràng.
