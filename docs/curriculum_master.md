# GIÁO ÁN & KHUNG CHƯƠNG TRÌNH MASTER (CURRICULUM & MENTOR MASTER GUIDE) — VIBE CODING 101

Tài liệu master này cung cấp toàn bộ tài nguyên giảng dạy, khung chương trình đào tạo, lộ trình năng lực đầu ra, đề cương slide bài giảng và kịch bản đứng lớp dành cho Giảng viên và Mentor của khóa học **Vibe Coding 101**.

---

## 📅 MỤC LỤC CHI TIẾT
1. [PHẦN 1: Tổng quan khung chương trình đào tạo (Lesson Plan Overview)](#phan-1-tong-quan-khung-chuong-trinh-dao-tao-lesson-plan-overview)
2. [PHẦN 2: Bản đồ lộ trình năng lực đầu ra (Learning Outcomes Roadmap)](#phan-2-ban-do-lo-trinh-nang-luc-dau-ra-learning-outcomes-roadmap)
3. [PHẦN 3: Đề cương chi tiết 20 Slide bài giảng (Slide Outlines)](#phan-3-de-cuong-chi-tiet-20-slide-bai-giang-slide-outlines)
4. [PHẦN 4: Hướng dẫn giảng dạy chi tiết cho Mentor (Teacher Notes)](#phan-4-huong-dan-giang-day-chi-tiet-cho-mentor-teacher-notes)

---

## 📊 PHẦN 1: TỔNG QUAN KHUNG CHƯƠNG TRÌNH ĐÀO TẠO (LESSON PLAN OVERVIEW)

Tài liệu này cung cấp bảng phân phối chi tiết 3 buổi học của chương trình **Vibe Coding 101** của CodeGym, làm nổi bật các công cụ, hoạt động trên lớp, hoạt động thực hành (Lab) và sản phẩm đầu ra tương ứng của từng buổi học.

### 1. Bảng phân phối chi tiết 3 buổi học cốt lõi

| Buổi | Tên buổi học & Thời lượng | Các công cụ chính | Hoạt động chính trên lớp | Hoạt động thực hành (Lab) | Đánh giá / Sản phẩm đầu ra |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Vibe Coding cấp 1: Từ ý tưởng đến sản phẩm đầu tiên**<br>*(2 giờ)* | Cursor, Claude, v0, Lovable, GitHub Copilot | 1. **Bạn đang làm sai điều gì?**: Các hiểu lầm và anti-pattern.<br>2. **Vibe coding là gì?**: Khái niệm và vòng lặp 5 bước.<br>3. **Demo**: Giảng viên build trực tiếp 1 sản phẩm thô áp dụng vòng lặp 5 bước. | **Thực hành Lab**: Học viên chọn ý tưởng cá nhân và tự build ứng dụng đầu tiên theo quy trình vibe coding 5 bước. | **01 Ứng dụng cá nhân đầu tay** (như LingoCard, Pomodoro, Habit Tracker) chạy tương tác thô trên trình duyệt. |
| **2** | **Vibe Coding cấp 2: Workflow chuyên nghiệp với IDE**<br>*(2 giờ)* | Cursor IDE (Chat panel, Agent mode, Context tag), Browser Console | 1. **Bản đồ vibe coding**: Các tình huống thuận lợi và rủi ro.<br>2. **Cursor IDE**: Phân biệt Ask/Agent, sử dụng phím tắt và `@` tags.<br>3. **Demo**: Giảng viên phát triển dự án bằng Cursor. | **Thực hành 1**: 3 tình huống với Cursor (thêm tính năng, sửa lỗi qua Console, giải thích code).<br>**Thực hành 2**: Build productivity tool tích hợp lưu trữ dữ liệu. | **01 Ứng dụng năng suất (Productivity Tool)** hoạt động ổn định, có tính năng lưu dữ liệu trên trình duyệt (Local Storage). |
| **3** | **Vibe Coding cấp 3: Tư duy sản phẩm**<br>*(2 giờ)* | Cursor Plan Mode, Composer, CLAUDE.md / Cursor Rules, Git | 1. **Workflow 4 lớp**: PRD/Spec ➔ Plan ➔ Context ➔ Review & Iterate.<br>2. **Demo**: Giảng viên thực hiện build theo đủ 4 lớp.<br>3. **Lộ trình tự học**: Các bước nâng cấp kỹ năng sau khóa. | **Thực hành Lab**: Áp dụng quy trình 4 lớp vào dự án: Tự viết PRD ngắn, sử dụng Plan Mode, tạo file cấu hình dài hạn CLAUDE.md/Cursor Rules. | **01 Hồ sơ dự án (Project Portfolio)** hoàn chỉnh gồm mã nguồn sạch, tài liệu PRD, cấu hình CLAUDE.md/Cursor Rules và lịch sử Git. |

### 2. Các mốc sản phẩm đầu ra cho truyền thông (Portfolio Milestones)

Media/PR Team có thể thu thập các sản phẩm theo từng buổi học để làm tư liệu truyền thông:
1.  **Sản phẩm Buổi 1 (Ý tưởng ➔ MVP)**:
    *   *Chi tiết*: Bản demo chạy thử của ứng dụng cá nhân đầu tay do học viên tự chọn ý tưởng và vibe code từ đầu.
    *   *Slogan truyền thông*: *"Học viên tự tay xây dựng ứng dụng chạy được chỉ sau 2 giờ học Vibe Coding đầu tiên"*.
2.  **Sản phẩm Buổi 2 (Productivity App với Local Storage)**:
    *   *Chi tiết*: Ứng dụng lưu trữ dữ liệu thực tế trên trình duyệt của người dùng mà không bị mất dữ liệu khi tải lại trang, được cấu trúc và tinh chỉnh chuyên nghiệp bằng Cursor IDE.
    *   *Slogan truyền thông*: *"Làm chủ công cụ Cursor IDE chuyên nghiệp để build sản phẩm có lưu trữ dữ liệu bền vững"*.
3.  **Sản phẩm Buổi 3 (Hồ sơ dự án chuẩn chỉnh)**:
    *   *Chi tiết*: Bộ sản phẩm tốt nghiệp hoàn thiện gồm: link ứng dụng chạy mượt mà, tài liệu PRD đặc tả chức năng, file `CLAUDE.md` định cấu trúc dự án và quản lý quy tắc code của AI, cùng lịch sử mã nguồn an toàn với Git.
    *   *Slogan truyền thông*: *"Nâng cấp tư duy từ Vibe Code tự do lên quy trình phát triển sản phẩm chuyên nghiệp như Kỹ sư công nghệ"*.

---

## 🗺️ PHẦN 2: BẢN ĐỒ LỘ TRÌNH NĂNG LỰC ĐẦU RA (LEARNING OUTCOMES ROADMAP)

Lộ trình được chia làm 3 chặng tương ứng với 3 buổi học, mỗi chặng được cấu trúc theo 4 khía cạnh: **Hiểu biết (Understanding)**, **Kỹ năng công cụ (Tool Skill)**, **Kỹ năng quy trình (Workflow Skill)** và **Sản phẩm thực tế (Practical Output)**.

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

---

## 🎨 PHẦN 3: ĐỀ CƯƠNG CHI TIẾT 20 SLIDE BÀI GIẢNG (SLIDE OUTLINES)

### BUỔI 1: VIBE CODING CẤP 1 - TỪ Ý TƯỞNG ĐẾN SẢN PHẨM ĐẦU TIÊN

| Slide | Tiêu đề slide | Ý chính nội dung | Bố cục trực quan | Minh họa & Ví dụ | Hướng dẫn Giảng dạy |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **1** | Vibe Coding 101 - Khởi đầu | Giới thiệu khóa học Vibe Coding 101 của CodeGym.<br>- Mục tiêu: Kiến tạo sản phẩm số không cần nền tảng lập trình sâu sắc. | Logo CodeGym và tiêu đề khóa học nổi bật trên nền tối Sleek Dark Mode. | Các ví dụ về ứng dụng thực tế do người không chuyên tự build bằng AI. | GV giới thiệu bản thân, tạo không khí hứng khởi và phá vỡ rào cản sợ code của học viên. |
| **2** | Bạn đang làm sai điều gì? | Các hiểu lầm phổ biến khi mới bắt đầu:<br>- Viết prompt khổng lồ "một phát ăn ngay".<br>- Chấp nhận code lỗi liên tục mà không rollback.<br>- Copy paste code mù quáng. | Hình ảnh so sánh giữa cách làm sai (Fix Loop vòng tròn) và cách làm đúng. | Ví dụ về một prompt quá dài làm AI bị quá tải và sinh code lỗi. | GV phân tích các anti-pattern giúp học viên hiểu tại sao họ từng thất bại khi dùng AI viết code. |
| **3** | Vibe Coding thực sự là gì? | Định nghĩa Vibe Coding:<br>- Con người làm Kiến trúc sư chỉ đạo (Orchestrator).<br>- AI Agent làm Thợ xây thực thi (Executor).<br>- Tầm quan trọng của việc ra lệnh và kiểm duyệt. | Sơ đồ phân chia hai vai trò rõ rệt: Con người (Thiết kế, Duyệt) và AI (Sinh code). | Trích dẫn nhận định của các chuyên gia công nghệ về xu hướng Vibe Coding. | GV giải thích triết lý Vibe Coding giúp học viên định vị đúng vai trò điều phối của mình. |
| **4** | Vòng lặp 5 bước của Vibe Coding | Quy trình phát triển cốt lõi:<br>1. Ý tưởng (Idea) ➔ 2. Mô tả (Prompt) ➔ 3. Thực thi (Execute) ➔ 4. Kiểm thử (Test) ➔ 5. Lặp & Mở rộng (Iterate). | Sơ đồ vòng lặp khép kín 5 bước nối tiếp nhau dạng mũi tên tròn. | Ví dụ luồng phát triển tính năng thêm thẻ từ vựng của app LingoCard. | GV giải thích cặn kẽ từng bước, nhấn mạnh bước 5 (Lặp) là mấu chốt để hoàn thiện sản phẩm. |
| **5** | GV Demo: Xây dựng sản phẩm đầu tiên | Trình diễn quy trình dựng app thô từ đầu:<br>- Khởi tạo app Pomodoro hoặc LingoCard.<br>- Prompt sinh giao diện ➔ Chạy thử ➔ Prompt lần 2 cải tiến. | Chia đôi màn hình: Một bên là công cụ v0/Lovable, một bên là trang web chạy thử. | Live demo viết prompt thêm nút Reset và đổi màu CSS sang Sleek Dark Mode. | GV vừa thực hiện live demo vừa giải thích cách viết prompt ngắn gọn, hiệu quả và quy trình kiểm thử. |
| **6** | Thực hành Lab: Sản phẩm cá nhân đầu tay | Học viên chọn 1 trong 3 đề bài (LingoCard, Habit Tracker, Pomodoro) và tự tay thực hiện quy trình 5 bước. | slide đếm ngược thời gian thực hành (60 phút) kèm checklist các mốc công việc. | Link tài liệu đề bài gợi ý `docs/student_handbook.md`. | GV và Mentor đi quanh lớp hỗ trợ học viên viết prompt và kiểm tra tính năng thô. |
| **7** | Trình bày sản phẩm & Bài tự luyện | Chia sẻ nhanh kết quả thực hành.<br>- Bài tập tuần: Chọn ý tưởng thứ 2 và thực hiện lại đầy đủ quy trình vibe coding 5 bước tại nhà. | Mẫu phiếu tự đánh giá nhanh sản phẩm. | Ảnh chụp giao diện các sản phẩm thô xuất sắc của học viên. | GV hướng dẫn học viên cách chia sẻ link preview và giao bài tập tự luyện trong tuần. |

---

### BUỔI 2: VIBE CODING CẤP 2 - WORKFLOW CHUYÊN NGHIỆP VỚI IDE

| Slide | Tiêu đề slide | Ý chính nội dung | Bố cục trực quan | Minh họa & Ví dụ | Hướng dẫn Giảng dạy |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **8** | Bản đồ Vibe Coding & Bộ công cụ | Khi nào vibe coding hiệu quả (app đơn giản, frontend tương tác)? Khi nào khó khăn/rủi ro (logic phức tạp)?<br>Phân vai: Cursor, Claude, v0, Lovable. | Bản đồ phân vùng công cụ theo mức độ phức tạp của dự án. | Bảng so sánh tính năng của Cursor IDE và các công cụ no-code. | GV giải thích bản đồ công cụ giúp học viên chọn đúng công cụ cho đúng việc. |
| **9** | Làm quen Cursor IDE chuyên nghiệp | Giới thiệu các chức năng cốt lõi:<br>- Chat panel (`Cmd/Ctrl + L`).<br>- Composer/Agent mode (`Cmd/Ctrl + I`).<br>- `@` context tags nạp file/folder/web. | Ảnh chụp giao diện Cursor có chỉ dẫn rõ các nút bấm và tổ hợp phím tắt. | Ví dụ tag `@App.tsx` nạp file chính để hỏi đáp trong chat panel. | GV hướng dẫn học viên mở folder dự án và thao tác các phím tắt cơ bản trên Cursor. |
| **10** | Phân biệt Ask Mode vs Agent Mode | Sự khác biệt cốt lõi:<br>- **Ask Mode**: AI giải thích, tư vấn, không sửa file.<br>- **Agent Mode**: AI lập kế hoạch, trực tiếp ghi/sửa code đa file. | Hình ảnh so sánh cơ chế hoạt động của Ask và Agent. | Ví dụ Ask giải thích lỗi crash, Agent trực tiếp sửa file để sửa lỗi crash đó. | GV nhấn mạnh lỗi phổ biến của người mới là chọn nhầm chế độ dẫn đến AI không thể viết code. |
| **11** | Thực hành 1: 3 tình huống với Cursor | Thực hành gỡ rối và chỉnh sửa code:<br>1. Thêm tính năng nhỏ.<br>2. Sửa lỗi qua Chrome Console (Inspect).<br>3. Bôi đen code yêu cầu AI giải thích. | Sơ đồ quy trình debug lỗi: Mở Console ➔ Copy lỗi đỏ ➔ Dán Cursor Chat ➔ Sửa lỗi. | Ảnh chụp màn hình Inspect Console chứa lỗi đỏ phổ biến. | GV hướng dẫn học viên cách Inspect Console và thực hành 3 tình huống trên máy. |
| **12** | Lưu trữ dữ liệu Local Storage | Tại sao cần Local Storage? (Lưu dữ liệu trên trình duyệt người dùng bền vững).<br>- Cách prompt Cursor tích hợp Local Storage. | Sơ đồ hoạt động của bộ nhớ trình duyệt (Local Storage) so với React state tạm thời. | Mẫu prompt: *"Hãy sửa `@App.tsx` lưu danh sách từ vựng vào Local Storage để F5 không mất..."* | GV giải thích khái niệm Local Storage một cách trực quan dễ hiểu không dùng thuật ngữ kỹ thuật khó. |
| **13** | Thực hành 2: Build Productivity Tool | Học viên nâng cấp ứng dụng cá nhân của mình, tích hợp thành công Local Storage và tối ưu code bằng Cursor. | Checklist yêu cầu của bài thực hành 2. | Sản phẩm LingoCard, Habit Tracker hoặc Pomodoro đã lưu dữ liệu thành công sau khi reload trang. | GV và Mentor hỗ trợ học viên sửa lỗi lưu trữ dữ liệu và kiểm tra tính năng. |
| **14** | Trình bày & Bài tập tự luyện | Thuyết trình nhanh app lưu trữ Local Storage.<br>- Bài tập tuần: Dùng Cursor IDE hoàn thiện và làm mượt giao diện, thêm tính năng lọc dữ liệu. | slide tổng kết các lỗi hay gặp khi tích hợp Local Storage. | Minh họa sản phẩm hoạt động mượt mà. | GV nhận xét nhanh, dặn dò học viên hoàn thiện ứng dụng bằng Cursor IDE tại nhà. |

---

### BUỔI 3: VIBE CODING CẤP 3 - TƯ DUY SẢN PHẨM CHUYÊN NGHIỆP

| Slide | Tiêu đề slide | Ý chính nội dung | Bố cục trực quan | Minh họa & Ví dụ | Hướng dẫn Giảng dạy |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **15** | Workflow 4 lớp chuyên nghiệp | Quy trình phát triển phần mềm có kỷ luật:<br>1. PRD/Spec ➔ 2. Plan ➔ 3. Context ➔ 4. Review & Iterate. | Sơ đồ 4 lớp bảo vệ dự án khỏi lỗi crash và lạc hướng của AI. | Sự khác biệt về độ ổn định của dự án áp dụng 4 lớp so với Vibe tự do. | GV giới thiệu workflow 4 lớp giúp học viên nâng tầm từ "vibe nghiệp dư" lên chuyên nghiệp. |
| **16** | Lớp 1: PRD/Spec (Viết Đặc tả ngắn) | Tại sao cần PRD? (AI hiểu bối cảnh tốt hơn, không tự bịa tính năng).<br>- Cách viết đặc tả thô bằng tiếng Việt tại `/docs/PRD.md`. | Cấu trúc một file PRD.md tiêu chuẩn cho một tính năng. | Ví dụ PRD cho tính năng xếp hạng tiến độ học tập. | GV hướng dẫn cách viết PRD ngắn gọn, thực tế để AI làm việc chính xác. |
| **17** | Lớp 2 & 3: Plan Mode & CLAUDE.md | **Plan**: Lập kế hoạch từng bước trước khi code.<br>**Context**: Tạo file `CLAUDE.md` làm bộ nhớ dài hạn hướng dẫn quy định style/lệnh dev cho AI. | Sơ đồ luồng: PRD ➔ Plan ➔ Duyệt kế hoạch ➔ Thực thi. | Mẫu cấu trúc file CLAUDE.md và màn hình duyệt kế hoạch trong Composer. | GV demo cách bắt AI lên kế hoạch (Plan Mode) và cách viết file CLAUDE.md làm context. |
| **18** | Lớp 4: Review Diff & Git Rollback | Kiểm soát chất lượng code sinh ra:<br>- Rà soát Diff đỏ/xanh lá trước khi Accept.<br>- **Git Discard Changes**: Rollback code khi bị kẹt Fix Loop. | Giao diện tab Source Control trong Cursor và cách bấm nút Discard Changes. | Ví dụ tình huống AI sửa hỏng app ➔ Discard Changes khôi phục trạng thái hoạt động tốt. | GV nhấn mạnh quy tắc vàng: Không prompt sửa lỗi quá 3 lần, hãy rollback và điều chỉnh context. |
| **19** | Thực hành Lab: Áp dụng quy trình 4 lớp | Học viên tự viết PRD ngắn cho tính năng mới của app tốt nghiệp, yêu cầu AI lập kế hoạch, tạo CLAUDE.md và thực thi có kiểm soát. | slide đếm ngược thời gian thực hành (55 phút). | Hồ sơ dự án mẫu chứa PRD.md, CLAUDE.md và lịch sử commit Git sạch. | GV và Mentor kiểm tra lịch sử Git và file CLAUDE.md của học viên để đánh giá tính kỷ luật. |
| **20** | Tốt nghiệp & Lộ trình tự học tiếp theo | Học viên thuyết trình sản phẩm tốt nghiệp và sơ đồ kiểm soát AI.<br>- Lộ trình tự học tiếp theo: Kết nối database đám mây, API, Auth bảo mật. | Bản đồ lộ trình nâng cấp kỹ năng sau khóa học. | Pháo hoa chúc mừng tốt nghiệp khóa học. | GV chúc mừng học viên, giải đáp thắc mắc cuối khóa và mở lộ trình tự học tiếp theo. |

---

## 🏫 PHẦN 4: HƯỚNG DẪN GIẢNG DẠY CHI TIẾT CHO MENTOR (TEACHER NOTES)

### BUỔI 1: VIBE CODING CẤP 1 - TỪ Ý TƯỞNG ĐẾN SẢN PHẨM ĐẦU TIÊN

#### 1. Kịch bản Đứng lớp & Demo của Giảng viên (25 phút)
*   **Thảo luận**: Chia sẻ về các anti-pattern (hiểu lầm): *"AI có thể viết toàn bộ ứng dụng lớn chỉ bằng một dòng prompt không?"*. Giải thích tại sao học viên hay bị lỗi và nản chí.
*   **Giới thiệu**: Định nghĩa Vibe Coding và vòng lặp 5 bước (Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp).
*   **Kịch bản Live Demo**:
    1. Mở công cụ Lovable.dev hoặc v0.dev trực tiếp trên máy chiếu.
    2. Nhập prompt tiếng Việt đơn giản tạo ứng dụng cá nhân (ví dụ: ứng dụng đếm giờ Pomodoro).
    3. AI sinh giao diện thô ➔ GV bấm chạy thử (Kiểm thử).
    4. GV viết tiếp prompt lần 2 để bổ sung tính năng (nút Reset và thay đổi âm thanh khi hết giờ) ➔ Trình bày cách lặp liên tục thay vì viết 1 prompt hoàn hảo.
    5. Trang trí CSS bằng prompt lần 3 (Gam màu Dark Mode, bo góc).

#### 2. Giám sát hoạt động Lab của Học viên (60 phút)
*   Mentor hướng dẫn học viên lựa chọn 1 đề bài thực hành cá nhân hữu ích (LingoCard, Habit Tracker, Pomodoro, hoặc Gym Dashboard).
*   Đảm bảo học viên viết prompt tiếng Việt rõ ràng, chia nhỏ yêu cầu, không copy paste code phức tạp.
*   *Mentor Check*: Đi quanh lớp để phát hiện học viên bị kẹt do prompt quá phức tạp ngay từ đầu. Hướng dẫn các em chia nhỏ từng nút bấm để prompt dần dần.

#### 3. Sản phẩm cần thu thập & Đánh giá (15 phút)
*   **Mốc sản phẩm**: Link chạy thử ứng dụng cá nhân đầu tay hoạt động cơ bản trên trình duyệt.
*   Mentor gửi ảnh chụp các sản phẩm xuất sắc về nhóm truyền thông.

---

### BUỔI 2: VIBE CODING CẤP 2 - WORKFLOW CHUYÊN NGHIỆP VỚI IDE

#### 1. Kịch bản Đứng lớp & Demo của Giảng viên (25 phút)
*   Mở Cursor IDE rỗng, demo kéo thả thư mục dự án vào Cursor.
*   **Demo 3 tình huống với Cursor**:
    1. *Thêm tính năng*: Nhấp `Cmd/Ctrl + I` (Composer), chuyển sang chế độ Agent, yêu cầu AI viết thêm một nút bấm hiển thị thông tin tác giả.
    2. *Sửa lỗi*: Mở Inspect Console trên Chrome, tạo ra một lỗi nhỏ (gọi sai tên biến). Trình chiếu lỗi đỏ, copy lỗi dán vào Cursor Chat panel (`Cmd/Ctrl + L`) và hỏi AI để sửa.
    3. *Giải thích code*: Bôi đen đoạn mã JavaScript vừa sinh ra, bấm `Cmd/Ctrl + L` yêu cầu AI giải thích cấu trúc.
*   **Demo tích hợp Local Storage**:
    * GV mở Composer (`Cmd/Ctrl + I`), sử dụng tag `@App.tsx` nạp file code chính.
    * Prompt: *"Hãy sửa code để lưu toàn bộ dữ liệu người dùng nhập vào Local Storage của trình duyệt. Đảm bảo F5 không mất dữ liệu."*
    * GV tải lại trang web trước lớp học để kiểm tra.

#### 2. Giám sát hoạt động Lab của Học viên (60 phút)
*   Mentor hỗ trợ kỹ thuật cài đặt Cursor IDE trên máy tính cá nhân của học viên.
*   Đảm bảo học viên làm đúng 3 bài thực hành với Cursor và tích hợp thành công Local Storage vào dự án cá nhân.
*   *Mentor Check*: Kiểm tra xem học viên có biết cách mở Inspect Console để tìm dòng lỗi đỏ hay không.

#### 3. Sản phẩm cần thu thập & Đánh giá (15 phút)
*   **Mốc sản phẩm**: Link chạy thử ứng dụng có tính năng lưu dữ liệu Local Storage bền vững.

---

### BUỔI 3: VIBE CODING CẤP 3 - TƯ DUY SẢN PHẨM CHUYÊN NGHIỆP

#### 1. Kịch bản Đứng lớp & Demo của Giảng viên (30 phút)
*   **Lớp 1 (PRD)**: GV tạo file `/docs/PRD.md` mô tả tính năng mới (ví dụ: bộ lọc danh sách từ vựng theo chữ cái).
*   **Lớp 2 (Plan)**: GV mở Composer, nạp `@docs/PRD.md` ở chế độ **Plan Mode** và yêu cầu đề xuất kế hoạch thực thi chi tiết. GV review kế hoạch trước lớp.
*   **Lớp 3 (Context)**: GV tạo file `CLAUDE.md` quy định Styling (ví dụ: *"Luôn sử dụng CSS nội tuyến, không sử dụng thư viện ngoài"*).
*   **Lớp 4 (Review & Rollback)**: GV chạy Composer chế độ Agent để code. GV demo cố ý prompt sai làm hỏng app ➔ Hướng dẫn học viên không sửa tiếp mà mở tab Source Control, bấm **Discard Changes** để rollback.

#### 2. Giám sát hoạt động Lab của Học viên (55 phút)
*   Học viên tự viết một PRD ngắn cho tính năng bổ sung của ứng dụng tốt nghiệp.
*   Thực hiện đúng quy trình nạp PRD lập kế hoạch trước khi code, tạo file `CLAUDE.md` và kiểm soát phiên bản qua Git Discard Changes.
*   *Mentor Check*: Yêu cầu học viên mở file `CLAUDE.md` và xem lịch sử Git của dự án để đảm bảo các em đã hiểu quy trình 4 lớp.

#### 3. Sản phẩm cần thu thập & Đánh giá (35 phút)
*   **Thuyết trình**: Học viên demo sản phẩm tốt nghiệp chạy mượt mà, giải thích quy trình kiểm soát AI.
*   **Mốc sản phẩm**: Hồ sơ dự án tốt nghiệp (mã nguồn sạch, tài liệu PRD, `CLAUDE.md`, lịch sử Git sạch sẽ).
*   Mentor đánh giá xếp loại đạt/xuất sắc cho từng dự án dựa trên rubric.
