# KHOÁ HỌC VIBE CODING 101: KIẾN TẠO SẢN PHẨM SỐ BẰNG AI

Bạn đã nghe nói nhiều về AI. Có thể bạn cũng đã thử nhờ ChatGPT, Claude, hay v0 viết code cho mình. Có thể bạn đã làm ra được một vài thứ trông tạm ổn - nhưng trong lòng vẫn lấn cấn một câu hỏi: **liệu mình đang làm có đúng cách không?**

Có những lúc AI sửa được lỗi rất nhanh, nhưng cũng có lúc nó cứ làm hỏng đi hỏng lại cùng một chỗ. Có những sản phẩm bạn build xong rồi nhưng không dám đụng vào nữa vì sợ hỏng. Có những bạn không biết bắt đầu từ đâu, không biết nên dùng Cursor, Claude, hay v0, và mỗi tool thực sự dùng cho việc gì.

**Vibe Coding 101** là khoá học nhằm giúp bạn giải quyết được những vướng mắc đó - không phải bằng cách học thuộc một tool nào cụ thể, mà bằng cách hiểu một workflow bài bản có thể áp dụng được với bất kỳ công cụ AI nào. Khóa học dành cho sinh viên, học sinh cấp 2-3, nhân viên văn phòng và quản lý muốn tự tay làm ra ứng dụng của riêng mình mà không cần nền tảng lập trình sâu sắc.

---

## 🎯 KẾT QUẢ ĐẦU RA SAU KHÓA HỌC (Learning Outcomes)

Sau 3 buổi học trực tiếp (mỗi buổi 2 giờ), học viên sẽ đạt được:
1.  **Hiểu rõ Vibe Coding là gì**, không là gì, và khi nào nó thực sự hiệu quả.
2.  **Có vài ứng dụng cá nhân thực sự dùng được trong cuộc sống** (ví dụ: ứng dụng luyện tập tiếng Anh, ứng dụng duy trì thói quen hàng ngày, ứng dụng quản lý chi tiêu cá nhân, hoặc công cụ hỗ trợ học tập).
3.  **Chọn đúng công cụ** (Cursor, Claude, v0, Lovable, GitHub Copilot...) cho từng loại việc, thay vì dùng một tool cho mọi thứ.
4.  **Nắm được workflow 4 lớp chuyên nghiệp** (viết spec, lập kế hoạch, quản lý context, vibe và review) mà các lập trình viên chuyên nghiệp đang dùng để build sản phẩm thật với AI.

---

## 📅 LỘ TRÌNH 3 BUỔI HỌC CỐT LÕI (3-Session Curriculum)

```mermaid
graph TD
    B1[Buổi 1: Vibe Coding Cấp 1<br>Ý tưởng đến Sản phẩm đầu tiên] -->|Thực hành Lab| L1[Áp dụng quy trình 5 bước<br>Build ứng dụng cá nhân đầu tay]
    B2[Buổi 2: Vibe Coding Cấp 2<br>Workflow chuyên nghiệp với IDE] -->|Thực hành Lab| L2[Sử dụng Cursor & Context Tag<br>Build app lưu dữ liệu Local Storage]
    B3[Buổi 3: Vibe Coding Cấp 3<br>Tư duy sản phẩm chuyên nghiệp] -->|Thực hành Lab| L3[Áp dụng quy trình 4 lớp<br>Viết PRD, Plan Mode & CLAUDE.md]
```

### Buổi 1 - Vibe Coding cấp 1: Từ ý tưởng đến sản phẩm đầu tiên
*   **Nội dung chính**:
    *   **Bạn đang làm sai điều gì?**: Những hiểu lầm và anti-pattern phổ biến khi mới bắt đầu Vibe Coding.
    *   **Vibe coding thực sự là gì?**: Định nghĩa Vibe Coding và vòng lặp 5 bước (Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp).
    *   **Giáo viên Demo**: Trực tiếp xây dựng một ứng dụng từ đầu, hướng dẫn cách prompt tốt và áp dụng vòng lặp 5 bước.
    *   **Thực hành Lab**: Chọn ý tưởng cá nhân và tự build ứng dụng đầu tiên theo hướng dẫn của Mentor.
    *   **Trình bày**: Chia sẻ nhanh sản phẩm, nhận phản hồi cải tiến.
*   **Sản phẩm nộp**: **01 Link chạy thử ứng dụng cá nhân đầu tay** (như LingoCard, Pomodoro, Habit Tracker) hoạt động thô trên trình duyệt.

### Buổi 2 - Vibe Coding cấp 2: Workflow chuyên nghiệp với IDE
*   **Nội dung chính**:
    *   **Bản đồ Vibe Coding & Bộ công cụ**: Đánh giá các tình huống vibe coding hiệu quả và các tình huống rủi ro/khó khăn; phân vai công cụ (Cursor, Claude, v0, Lovable).
    *   **Làm chủ Cursor IDE**: Cách sử dụng Chat panel, Agent mode (Composer), Context tags (`@files`, `@folders`, `@web`), và phân biệt giữa chế độ Ask và Agent.
    *   **Thực hành phần 1**: Giải quyết 3 tình huống căn bản với Cursor (Thêm tính năng nhỏ, Sửa lỗi dùng Console Log, Giải thích mã nguồn).
    *   **Thực hành phần 2**: Build một productivity tool có lưu trữ dữ liệu (Local Storage) để không bị mất thông tin khi tải lại trang.
*   **Sản phẩm nộp**: **01 Link mã nguồn/chạy thử Productivity Tool** có tính năng lưu dữ liệu trên trình duyệt.

### Buổi 3 - Vibe Coding cấp 3: Tư duy sản phẩm
*   **Nội dung chính**:
    *   **Workflow 4 lớp chuyên nghiệp**: PRD/Spec (Đặc tả) ➔ Plan (Kế hoạch) ➔ Context (Bối cảnh dài hạn) ➔ Review & Iterate (Đọc soát và kiểm soát phiên bản).
    *   **Tự viết PRD ngắn**: Chuyển ý tưởng thành tài liệu yêu cầu sản phẩm thô làm bối cảnh đầu vào tốt nhất cho AI.
    *   **Plan Mode & Context Control**: Sử dụng Plan Mode trong Cursor Composer để lập kế hoạch trước khi sinh code; viết và duy trì file `CLAUDE.md` hoặc `Cursor Rules`.
    *   **Review & Rollback**: Cách đọc soát mã nguồn AI sinh ra trước khi Accept, sử dụng Git Discard Changes để rollback nhanh khi kẹt vòng lặp sửa lỗi (Fix Loop).
*   **Sản phẩm nộp**: **01 Hồ sơ dự án tốt nghiệp (Project Portfolio)** hoàn chỉnh gồm mã nguồn sạch, tài liệu PRD, file `CLAUDE.md` / `Cursor Rules` và lịch sử Git rollback rõ ràng.

---

## 🏆 TIÊU CHUẨN ĐÁNH GIÁ TỐT NGHIỆP (Graduation Assessment)

Học viên được công nhận tốt nghiệp khóa học khi hoàn thành các chỉ tiêu thực hành:
*   [ ] **Sản phẩm Buổi 1**: 01 Ứng dụng cá nhân chạy được trên trình duyệt áp dụng vòng lặp 5 bước.
*   [ ] **Sản phẩm Buổi 2**: 01 Ứng dụng có lưu trữ dữ liệu Local Storage được phát triển bằng Cursor sử dụng thành thạo `@` context tags.
*   [ ] **Sản phẩm Buổi 3**: Dự án hoàn thiện được cấu trúc theo Workflow 4 lớp: có file PRD mô tả tính năng, file `CLAUDE.md` quản lý cấu hình dự án, và lịch sử Git sạch sẽ.
*   [ ] **Kỹ năng Cứu hộ**: Biết cách đọc lỗi Console và sử dụng tính năng Git Discard Changes để khôi phục mã nguồn khi gặp sự cố, tuyệt đối không lún sâu vào bẫy Fix Loop quá 3 lần.

---

## 📂 HƯỚNG DẪN TRA CỨU TÀI LIỆU DỰ ÁN

*   **Chỉ mục thuật ngữ & Định nghĩa**: [CONTEXT.md](docs/CONTEXT.md) (Glossary of terms & boundaries).
*   **Khung chương trình chi tiết**: [lesson_plan_overview.md](docs/curriculum/lesson_plan_overview.md) (Bảng phân phối 3 buổi học chi tiết).
*   **Lộ trình năng lực đầu ra**: [learning_outcomes_roadmap.md](docs/curriculum/learning_outcomes_roadmap.md) (Năng lực chi tiết theo 3 chặng học tập).
*   **Cẩm nang thực hành học viên**: [student_handbook.md](docs/student/student_handbook.md) (Hướng dẫn thực tế, phím tắt, các mẫu prompt và bài tập Lab).
*   **Giáo án hướng dẫn của Mentor**: [teacher_notes.md](docs/curriculum/teacher_notes.md) (Kịch bản demo và giám sát lớp học).
*   **Bảng kiểm ý tưởng dự án**: [project_ideas_checklist.md](docs/student/project_ideas_checklist.md) (Checklist tính năng gợi ý cho dự án cá nhân).
*   **Mẫu prompt phỏng vấn thiết kế sản phẩm**: [prompt_mau_ba.md](docs/student/prompt_mau_ba.md) (Prompt đóng vai BA/PM phỏng vấn và đặc tả sản phẩm).
*   **Bài thi trắc nghiệm cuối khóa**: [final_quiz.md](docs/assessment/final_quiz.md) (Kiểm tra lý thuyết về workflow và kỹ năng Cursor).
*   **Bài kiểm tra đầu vào & đánh giá**: [placement_guide.md](docs/assessment/placement_guide.md) (Hợp nhất bộ câu hỏi và hướng dẫn phân loại học viên).
*   **Tiêu chí đánh giá & Phiếu điểm**: [assessment_rubric.md](docs/assessment/assessment_rubric.md) (Thang điểm và mẫu chấm điểm dự án tốt nghiệp).
*   **Bài học nhập môn (Interactive & A4):**
    *   Buổi 1: [Giao diện tương tác](beginner_lesson_buoi1.html) | [Bản in A4](beginner_lesson_buoi1_A4.html)
    *   Buổi 2: [Giao diện tương tác](beginner_lesson_buoi2.html) | [Bản in A4](beginner_lesson_buoi2_A4.html)
    *   Buổi 3: [Giao diện tương tác](beginner_lesson_buoi3.html) | [Bản in A4](beginner_lesson_buoi3_A4.html)
*   **Slide bài giảng Reveal.js**: [slide_outlines.md](docs/curriculum/slide_outlines.md) & [slides.html](slides.html).
*   **Vận hành & Marketing:**
    *   Tự động hóa Email: [lead_automation_guide.md](docs/marketing_operations/lead_automation_guide.md).
    *   Kịch bản Podcast: [notebooklm_script.md](docs/marketing_operations/notebooklm_script.md).

---

## 🌐 TÀI NGUYÊN THAM KHẢO TOÀN CẦU

Khóa học Vibe Coding 101 của CodeGym tham chiếu các dự án mã nguồn mở uy tín:
*   [Datawhale Easy-Vibe](https://github.com/datawhalechina/easy-vibe) - Dự án hướng dẫn Vibe Coding mã nguồn mở lớn nhất thế giới.
*   [Matt Pocock Skills](https://github.com/mattpocock/skills) - Khung phát triển năng lực AI Code có kỷ luật.
*   [HKUDS DeepTutor](https://github.com/HKUDS/DeepTutor) - Nghiên cứu ứng dụng tác nhân AI trong hỗ trợ giáo dục.
*   [OpenSpec](https://openspec.dev/) & [GitHub Spec-kit](https://github.com/github/spec-kit) - Tiêu chuẩn phát triển phần mềm định hướng đặc tả (Spec-Driven Development).
