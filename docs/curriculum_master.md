# GIÁO ÁN & KHUNG CHƯƠNG TRÌNH MASTER (CURRICULUM & MENTOR MASTER GUIDE) — VIBE CODING 101

Tài liệu master này cung cấp toàn bộ tài nguyên giảng dạy, khung chương trình đào tạo, lộ trình năng lực đầu ra, đề cương slide bài giảng và kịch bản đứng lớp dành cho Giảng viên và Mentor của khóa học **Vibe Coding 101** (tập trung vào chương trình 3 buổi học cốt lõi).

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
| **1** | **Vibe Coding cấp 1: Từ ý tưởng đến sản phẩm đầu tiên**<br>*(2 giờ)* | Cursor, Claude, v0, Lovable, GitHub Copilot, Canva Code | 1. **Bạn đang làm sai điều gì?**: Các hiểu lầm và anti-pattern.<br>2. **Vibe coding là gì?**: Khái niệm và vòng lặp 5 bước.<br>3. **AI Agent Squad**: Giới thiệu kịch bản phối hợp Designer & Developer Agent trong doanh nghiệp.<br>4. **Demo**: Giảng viên build trực tiếp 1 sản phẩm thô áp dụng vòng lặp 5 bước. | **Thực hành Lab**: Học viên chọn ý tưởng cá nhân và tự build ứng dụng đầu tay (Pomodoro, LingoCard, Habit Tracker) bằng v0/Lovable/Canva Code. | **01 Ứng ứng cá nhân đầu tay** chạy tương tác thô trên trình duyệt. |
| **2** | **Vibe Coding cấp 2: Môi trường lập trình với IDE**<br>*(2 giờ)* | Cursor IDE (Chat panel, Agent mode, Context tag), Browser Console | 1. **Bản đồ vibe coding**: Các tình huống thuận lợi và rủi ro.<br>2. **Cursor IDE**: Phân biệt Ask/Agent, sử dụng phím tắt và `@` tags.<br>3. **Local Storage**: Khái niệm lưu trữ bền vững phía trình duyệt.<br>4. **Demo**: Giảng viên phát triển và sửa lỗi bằng Cursor. | **Thực hành 1**: 3 tình huống với Cursor (thêm tính năng, sửa lỗi qua Console, giải thích code).<br>**Thực hành 2**: Tích hợp lưu trữ Local Storage vào sản phẩm để tải lại trang không mất dữ liệu. | **01 Ứng dụng năng suất (Productivity Tool)** hoạt động ổn định, có lưu trữ dữ liệu tại chỗ (Local Storage). |
| **3** | **Vibe Coding cấp 3: Tư duy sản phẩm & Dự án AI Agent**<br>*(2 giờ)* | Cursor Plan Mode, Composer, CLAUDE.md, Git, `/to-prd` | 1. **Workflow 4 lớp**: Spec-Driven Development (SDD) ➔ Plan ➔ Context ➔ Review & Iterate.<br>2. **AI Agent Capstones**: Giới thiệu 3 chủ đề dự án AI Agent thực tế doanh nghiệp.<br>3. **Demo**: Giảng viên code dự án theo quy trình 4 lớp có Git Rollback.<br>4. **Lộ trình Upsell**: Giới thiệu khóa học 10 phần Full-Stack kết nối Supabase. | **Thực hành Lab**: Áp dụng quy trình 4 lớp để thiết kế và vibe code giao diện dashboard + CMS giả lập cho một dự án AI Agent (CV screening, Lead scorer, AI Tutor) thô sử dụng Local Storage. | **01 Hồ sơ dự án (Project Portfolio)** gồm mã nguồn sạch, đặc tả `/docs/PRD.md` được viết theo phương pháp SDD thông qua `/to-prd`, cấu hình `CLAUDE.md`, và lịch sử Git. |

### 2. Định hướng phễu Upsell lên Khóa học 10 Phần
Ở cuối Buổi 3, Mentor sẽ thực hiện demo nhanh việc kết nối ứng dụng AI Agent của học viên với **Cơ sở dữ liệu đám mây Supabase**, tích hợp **chức năng Đăng nhập (Auth)** và **deploy tên miền riêng (Custom Domain)**.
*   *Thông điệp*: *"Ứng dụng hiện tại đang chạy Local Storage trên máy của bạn. Để biến nó thành một sản phẩm SaaS thực thụ chạy trên Internet, lưu trữ hàng triệu dữ liệu người dùng và có đăng nhập bảo mật, hãy đăng ký khóa học tiếp theo: **Vibe Coding Full-Stack 10 Phần**"*.

---

## 🗺️ PHẦN 2: BẢN ĐỒ LỘ TRÌNH NĂNG LỰC ĐẦU RA (LEARNING OUTCOMES ROADMAP)

Lộ trình được chia làm 3 chặng tương ứng với 3 buổi học:

### CHẶNG 1: VIBE CODING CẤP 1 (Buổi 1)
*Trọng tâm: Phá vỡ tư duy lập trình truyền thống, hiểu bản chất AI Agent Squad và làm quen với vòng lặp 5 bước.*
*   **Understanding (Hiểu biết)**:
    *   Hiểu bản chất Vibe Coding: Con người làm Orchestrator (Kiến trúc sư chỉ đạo), AI làm Executor (Thợ xây thực thi).
    *   Nhận diện các hiểu lầm và anti-pattern phổ biến (prompt quá dài "một phát ăn ngay", copy code mù quáng).
    *   Hiểu khái niệm AI Agent và Case Study **AI Agent Squad** (sự cộng tác giữa Designer Agent & Developer Agent).
*   **Tool Skill (Kỹ năng công cụ)**:
    *   Biết cách sử dụng Canva Code, v0.dev, Lovable để tạo MVP giao diện thô cực nhanh.
    *   Biết cách giao tiếp cơ bản với các chatbot AI bằng ngôn ngữ tự nhiên rõ ràng để sinh giao diện web.
*   **Workflow Skill (Kỹ năng quy trình)**:
    *   Áp dụng **Vòng lặp 5 bước của Vibe Coding**: Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp.
*   **Practical Output (Sản phẩm thực tế)**:
    *   **01 MVP thô** (Pomodoro, LingoCard, Habit Tracker) chạy tương tác cơ bản trên trình duyệt.

### CHẶNG 2: VIBE CODING CẤP 2 (Buổi 2)
*Trọng tâm: Làm chủ môi trường lập trình tích hợp Cursor IDE và tích hợp lưu trữ dữ liệu tại chỗ.*
*   **Understanding (Hiểu biết)**:
    *   Phân biệt rõ ràng vai trò của Cursor IDE, GitHub Copilot, Claude, v0 và Lovable.
    *   Hiểu sự khác biệt giữa **Ask Mode** (Hỏi đáp, giải thích) và **Agent Mode** (Trực tiếp ghi/sửa code).
    *   Hiểu nguyên lý lưu dữ liệu bền vững phía trình duyệt (**Local Storage**).
*   **Tool Skill (Kỹ năng công cụ)**:
    *   Sử dụng Cursor IDE thành thạo: Chat panel (`Cmd/Ctrl + L`), Composer/Agent mode (`Cmd/Ctrl + I`).
    *   Sử dụng phím tắt Cursor và cơ chế ngữ cảnh **Context Tags (`@Files`, `@Folders`, `@Web`)**.
    *   Biết cách mở trình duyệt Inspect, đọc lỗi Console (dòng chữ đỏ) và sao chép lỗi nạp cho AI để sửa lỗi.
*   **Workflow Skill (Kỹ năng quy trình)**:
    *   Làm chủ quy trình giải quyết 3 tình huống căn bản với Cursor: Thêm một tính năng nhỏ, Sửa một lỗi phát sinh và Yêu cầu AI giải thích cấu trúc code.
*   **Practical Output (Sản phẩm thực tế)**:
    *   **01 Ứng dụng năng suất (Productivity Tool)** đã tích hợp Local Storage lưu trữ dữ liệu bền vững khi reload trang (F5).

### CHẶNG 3: VIBE CODING CẤP 3 (Buổi 3)
*Trọng tâm: Xây dựng tư duy sản phẩm chuyên nghiệp bằng Workflow 4 lớp có kỷ luật và kiểm soát phiên bản.*
*   **Understanding (Hiểu biết)**:
    *   Hiểu rõ **Workflow 4 lớp chuyên nghiệp**: Spec-Driven Development (SDD) ➔ Plan ➔ Context ➔ Review & Iterate.
    *   Hiểu cách thức một dự án AI Agent thực tế hoạt động (CV screening, Lead scoring, AI Tutor) và cách định hình hệ thống.
    *   Nhìn nhận rõ lộ trình phát triển bản thân thông qua phễu học tập lên khóa học Full-stack.
*   **Tool Skill (Kỹ năng công cụ)**:
    *   Sử dụng phương pháp Spec-Driven Development (SDD) và kỹ năng `/to-prd` để tạo tài liệu đặc tả sản phẩm nhanh chóng, đầy đủ cấu trúc.
    *   Sử dụng chế độ **Plan Mode** trong Cursor để lập kế hoạch trước khi code.
    *   Thiết lập và duy trì bộ nhớ dài hạn của dự án qua file **`CLAUDE.md`** hoặc **`Cursor Rules`**.
    *   Sử dụng Git (nút **Discard Changes** trong Cursor) để khôi phục mã nguồn, chống bẫy sửa lỗi vòng tròn (Fix Loop).
*   **Workflow Skill (Kỹ năng quy trình)**:
    *   Bắt AI lập kế hoạch cụ thể (Plan) và review kế hoạch đó trước khi sửa code.
    *   Review mã nguồn AI sinh ra trước khi Accept; biết cách Discard Changes để quay về phiên bản chạy tốt gần nhất khi AI sửa hỏng.
*   **Practical Output (Sản phẩm thực tế)**:
    *   **01 Hồ sơ dự án tốt nghiệp (Project Portfolio)** thiết kế và vibe code giao diện dashboard + CMS giả lập cho một ứng dụng AI Agent dịch vụ thô sử dụng Local Storage, bao gồm file đặc tả `PRD.md` được xây dựng theo phương pháp SDD, file `CLAUDE.md` và lịch sử commit Git sạch sẽ.

---

## 🎨 PHẦN 3: ĐỀ CƯƠNG CHI TIẾT 20 SLIDE BÀI GIẢNG (SLIDE OUTLINES)

### BUỔI 1: VIBE CODING CẤP 1 - TỪ Ý TƯỞNG ĐẾN SẢN PHẨM ĐẦU TIÊN (Slides 1 - 8)

| Slide | Tiêu đề slide | Ý chính nội dung | Bố cục trực quan | Hướng dẫn Giảng dạy |
| :---: | :--- | :--- | :--- | :--- |
| **1** | Vibe Coding 101 - Khởi đầu | Giới thiệu khóa học Vibe Coding 101 của CodeGym.<br>- Mục tiêu: Kiến tạo sản phẩm số không cần viết code thủ công. | Logo CodeGym, tiêu đề khóa học nổi bật trên nền tối Sleek Dark Mode. | GV giới thiệu bản thân, phá vỡ rào cản sợ lập trình của học viên. |
| **2** | Bạn đang làm sai điều gì? | Các hiểu lầm phổ biến:<br>- Viết prompt khổng lồ "một phát ăn ngay".<br>- Chấp nhận code lỗi liên tục mà không rollback.<br>- Copy paste code mù quáng. | Hình ảnh so sánh giữa cách làm sai (Fix Loop vòng tròn) và cách làm đúng. | GV phân tích các anti-pattern giúp học viên hiểu tại sao họ từng thất bại khi dùng AI viết code. |
| **3** | Vibe Coding thực sự là gì? | Định nghĩa Vibe Coding:<br>- Sử dụng AI/LLM sinh mã nguồn qua ngôn ngữ tự nhiên thay vì viết tay.<br>- Con người làm Orchestrator (điều phối), AI làm Executor (thực thi).<br>- Phù hợp cho fast prototyping mà không cần đọc soát kỹ từng dòng code. | Sơ đồ phân chia hai vai trò rõ rệt: Con người và AI. | GV giải thích triết lý Vibe Coding giúp học viên định vị đúng vai trò của mình. |
| **4** | Tư duy Vibe Coder (Mindset) | Cách tiếp cận tư duy mới:<br>- Coi AI như Junior Developer để đối thoại liên tục, cung cấp ngữ cảnh rõ ràng.<br>- Chuyển đổi vai trò sang chỉ đạo, điều phối dự án đi đúng hướng mà không cần thuộc lòng cú pháp. | Màn hình so sánh vai trò: AI (Junior Dev) vs Con người (Director). | GV giúp học viên thay đổi mindset từ tự viết code sang chỉ đạo AI một cách bài bản. |
| **5** | Vòng lặp 5 bước Vibe Coding | Quy trình phát triển cốt lõi:<br>1. Ý tưởng ➔ 2. Prompt ➔ 3. Thực thi ➔ 4. Kiểm thử ➔ 5. Lặp. | Sơ đồ vòng lặp khép kín 5 bước nối tiếp nhau dạng mũi tên tròn. | GV giải thích cặn kẽ từng bước, nhấn mạnh bước 5 (Lặp) là mấu chốt để hoàn thiện sản phẩm. |
| **6** | Case Study: AI Agent Squad | Khái niệm AI Agent thực tế.<br>- CrewAI, LangGraph, AutoGen hoạt động như thế nào?<br>- Phân vai trò: Designer Agent, Developer Agent. | Sơ đồ cộng tác của một "phi đội" AI Agent trong doanh nghiệp. | Giới thiệu case study từ kho 500 AI Agents để kích thích trí tò mò của học viên. |
| **7** | GV Demo: Build MVP thô | Trình diễn quy trình dựng app thô từ đầu:<br>- Khởi tạo app Pomodoro hoặc LingoCard thô.<br>- Prompt sinh giao diện ➔ Chạy thử ➔ Prompt lần 2 cải tiến. | Chia đôi màn hình: Một bên là công cụ v0/Lovable, một bên là trang web chạy thử. | GV thực hiện live demo vừa giải thích cách viết prompt ngắn gọn, hiệu quả và quy trình kiểm thử. |
| **8** | Thực hành Lab: Sản phẩm đầu tay | Học viên chọn 1 trong các đề bài (LingoCard, Habit Tracker, Pomodoro, Gym Dashboard) và tự thực hiện quy trình 5 bước. | Slide đếm ngược thời gian thực hành (60 phút) kèm checklist các mốc công việc. | GV và Mentor đi quanh lớp hỗ trợ học viên viết prompt và kiểm tra tính năng thô. |

### BUỔI 2: VIBE CODING CẤP 2 - WORKFLOW CHUYÊN NGHIỆP VỚI IDE (Slides 9 - 15)

| Slide | Tiêu đề slide | Ý chính nội dung | Bố cục trực quan | Hướng dẫn Giảng dạy |
| :---: | :--- | :--- | :--- | :--- |
| **9** | Bản đồ Vibe Coding & Cursor | Khi nào vibe coding hiệu quả (app đơn giản)? Khi nào khó khăn/rủi ro (logic phức tạp)?<br>Phân vai: Cursor, Claude, v0 (sinh component lẻ), Lovable (sinh app hoàn chỉnh). | Bản đồ phân vùng công cụ theo mức độ phức tạp của dự án. | GV giải thích bản đồ công cụ giúp học viên chọn đúng công cụ cho đúng việc. |
| **10**| Làm quen Cursor IDE chuyên nghiệp | Định nghĩa & tính năng Cursor:<br>- Code editor trên nền VS Code tích hợp AI xuyên suốt.<br>- Hỗ trợ điều hướng, sửa codebase lớn không tự viết mà không cần đọc mọi dòng xung quanh.<br>- Chức năng: Chat panel (`Cmd/Ctrl+L`), Composer (`Cmd/Ctrl+I`), `@` tags. | Ảnh chụp giao diện Cursor có chỉ dẫn rõ các nút bấm và tổ hợp phím tắt. | GV định nghĩa vai trò của Cursor và hướng dẫn các phím tắt cơ bản. |
| **11**| Phân biệt Ask Mode vs Agent Mode | Sự khác biệt cốt lõi:<br>- **Ask Mode**: AI giải thích, tư vấn, không sửa file.<br>- **Agent Mode**: AI lập kế hoạch, trực tiếp viết và sửa code. | Hình ảnh so sánh cơ chế hoạt động của Ask và Agent. | GV nhấn mạnh lỗi phổ biến là chọn nhầm chế độ dẫn đến AI không thể sửa code. |
| **12**| Thực hành 1: 3 tình huống với Cursor | Thực hành gỡ rối và chỉnh sửa code:<br>1. Thêm tính năng nhỏ.<br>2. Sửa lỗi qua Chrome Console (Inspect).<br>3. Bôi đen code yêu cầu AI giải thích. | Sơ đồ quy trình debug lỗi: Mở Console ➔ Copy lỗi đỏ ➔ Dán Cursor Chat ➔ Sửa lỗi. | GV hướng dẫn học viên cách Inspect Console và thực hành 3 tình huống trên máy. |
| **13**| Lưu trữ dữ liệu Local Storage | Tại sao cần Local Storage? (Lưu dữ liệu trên trình duyệt người dùng bền vững).<br>- Cách prompt Cursor tích hợp Local Storage. | Sơ đồ hoạt động của bộ nhớ trình duyệt (Local Storage) so với React state tạm thời. | GV giải thích khái niệm Local Storage một cách trực quan dễ hiểu không dùng thuật ngữ kỹ thuật khó. |
| **14**| Thực hành 2: Build Productivity Tool | Học viên nâng cấp ứng dụng cá nhân của mình, tích hợp thành công Local Storage và tối ưu code bằng Cursor. | Checklist yêu cầu của bài thực hành 2. | GV và Mentor hỗ trợ học viên sửa lỗi lưu trữ dữ liệu và kiểm tra tính năng. |
| **15**| Tổng kết Buổi 2 & Bài tập tự luyện | Thuyết trình nhanh app lưu trữ Local Storage.<br>- Bài tập tuần: Dùng Cursor IDE hoàn thiện và làm mượt giao diện, thêm tính năng lọc dữ liệu. | Slide tổng kết các lỗi hay gặp khi tích hợp Local Storage. | GV nhận xét nhanh, dặn dò học viên hoàn thiện ứng dụng bằng Cursor IDE tại nhà. |

### BUỔI 3: VIBE CODING CẤP 3 - TƯ DUY SẢN PHẨM CHUYÊN NGHIỆP (Slides 16 - 23)

| Slide | Tiêu đề slide | Ý chính nội dung | Bố cục trực quan | Hướng dẫn Giảng dạy |
| :---: | :--- | :--- | :--- | :--- |
| **16**| Workflow 4 lớp chuyên nghiệp | Quy trình phát triển phần mềm có kỷ luật:<br>1. Spec-Driven Development (SDD) ➔ 2. Plan ➔ 3. Context ➔ 4. Review & Iterate. | Sơ đồ 4 lớp bảo vệ dự án khỏi lỗi crash và lạc hướng của AI. | GV giới thiệu workflow 4 lớp giúp học viên nâng tầm từ "vibe tự do" lên chuyên nghiệp. |
| **17**| Lớp 1: Spec-Driven Development (SDD) & `/to-prd` | Định nghĩa SDD: Viết đặc tả mô tả các tính năng (features), luồng người dùng (user flows), cấu trúc dữ liệu (data structure) và quy tắc quan trọng (rules) trước khi code.<br>- Cách viết đặc tả thô bằng tiếng Việt tại `/docs/PRD.md` qua kỹ năng `/to-prd`. | Sơ đồ 4 cột trụ của SDD (Tính năng, Luồng người dùng, Cấu trúc dữ liệu, Quy tắc). | GV hướng dẫn cách viết tài liệu SDD/PRD ngắn gọn, thực tế để AI làm việc chính xác. |
| **18**| Lớp 2 & 3: Plan Mode & CLAUDE.md | **Plan**: Lập kế hoạch từng bước trước khi code.<br>**Context**: Tạo file `CLAUDE.md` làm bộ nhớ dài hạn hướng dẫn quy định style/lệnh cho AI. | Sơ đồ luồng: PRD ➔ Plan ➔ Duyệt kế hoạch ➔ Thực thi. | GV demo cách bắt AI lên kế hoạch (Plan Mode) và cách viết file CLAUDE.md làm context. |
| **19**| Lựa chọn Tech Stack & Quy tắc Code | **Tech Stack**: React, Next.js, Python, Tailwind. Tránh tech stack ngách.<br>**Preferences**: Định hình Coding Preferences từ đầu trong CLAUDE.md.<br>**Modular**: Giữ code nhỏ gọn, chia file.<br>**Refactor**: Dọn dẹp codebase thường xuyên. | Bố cục chia đôi: Trái (Tech Stack & Preferences), Phải (Modular & Refactor). | GV giảng giải cách kiểm soát chất lượng code, tránh codebase phình to mất kiểm soát. |
| **20**| Lớp 4: Review Diff & Git Rollback | Kiểm soát chất lượng code sinh ra:<br>- Rà soát Diff đỏ/xanh lá trước khi Accept.<br>- **Git Discard Changes**: Rollback code khi bị kẹt Fix Loop. | Giao diện tab Source Control trong Cursor và cách bấm nút Discard Changes. | GV nhấn mạnh quy tắc vàng: Không prompt sửa lỗi quá 3 lần, hãy rollback và điều chỉnh context. |
| **21**| Thực hành Lab: Capstone AI Agent thô | Học viên chọn 1 trong 3 đề tài AI Agent (CV screening, Lead scoring, AI Tutor) và dựng giao diện + CMS Admin giả lập (Local Storage) áp dụng SDD. | Slide đếm ngược thời gian thực hành (50 phút) kèm checklist. | GV và Mentor kiểm tra lịch sử Git, file PRD (tuân thủ SDD), và cấu hình `CLAUDE.md` of học viên để đánh giá tính kỷ luật. |
| **22**| Giải đáp thắc mắc thực tế (Q&A) | Trả lời các thắc mắc phổ biến từ form đăng ký:<br>- Làm game bằng AI/Unity.<br>- AI thay thế coder.<br>- Tối ưu chi phí/token.<br>- Gỡ lỗi khi chưa biết code. | Chia 4 góc glass-panel tương ứng 4 chủ đề Q&A nóng nhất. | GV giải thích và tạo diễn đàn thảo luận mở với học viên. |
| **23**| Tốt nghiệp & Lộ trình Upsell Full-Stack | Học viên thuyết trình sản phẩm tốt nghiệp thô.<br>- Demo nhanh kết nối database Supabase đám mây & Auth.<br>- Pitching khóa học 10 phần Full-Stack tiếp theo. | Sơ đồ chuyển đổi từ Local Storage sang Supabase Database + Auth + Custom Domain. | GV chúc mừng học viên tốt nghiệp, giải đáp thắc mắc cuối khóa và mở lộ trình upsell khóa học tiếp theo. |

---

## 🏫 PHẦN 4: HƯỚNG DẪN GIẢNG DẠY CHI TIẾT CHO MENTOR (TEACHER NOTES)

### BUỔI 1: VIBE CODING CẤP 1 - TỪ Ý TƯỞNG ĐẾN SẢN PHẨM ĐẦU TIÊN
*   **Thảo luận & Phá băng (Icebreaker)**: Khai thác nỗi sợ viết code của học viên. Minh họa sự khác biệt: Lập trình viên truyền thống gõ từng dòng lệnh, còn Vibe Coder điều phối AI như một PM quản lý lập trình viên.
    *   *Kịch bản cá nhân hóa:* Giảng viên công bố số liệu thống kê vui về lớp học này: Tổng cộng 15 học viên, trong đó ~66% là người đi làm từ các lĩnh vực rất đa dạng (Kinh doanh, Kỹ thuật sản xuất, Hành chính công, Đồ họa), và 26% là sinh viên CNTT. Nhấn mạnh 2 case truyền cảm hứng: Học viên lớn tuổi nhất (anh Trương Công Đạt - 1969, 57 tuổi) và học viên nhỏ tuổi nhất (bé Văn Bá Duy Nam - 2013, 13 tuổi). Trực tiếp "phá băng", khẳng định Vibe Coding mở ra cơ hội tạo ứng dụng cho mọi lứa tuổi mà không cần ghi nhớ mã lệnh.
*   **Giới thiệu Case Study AI Agent Squad**:
    * Mentor mở slide vẽ mô hình hoạt động của AI Agent Squad (CrewAI/LangGraph).
    * Giải thích: *"Trong doanh nghiệp thực tế, các AI Agent được phân vai rõ ràng: một Agent chuyên viết nội dung, một Agent chuyên thiết kế hình ảnh, một Agent chuyên kiểm thử. Hôm nay, chúng ta sẽ bắt đầu bằng cách đóng vai trò Kiến trúc sư để điều hành phi đội Agent của riêng mình dựng MVP thô."*
*   **Kịch bản Live Demo**:
    1. Mở v0.dev hoặc Lovable.dev trước lớp.
    2. Nhập prompt tiếng Việt đơn giản tạo ứng dụng cá nhân Pomodoro thô.
    3. AI sinh giao diện thô ➔ GV bấm chạy thử (Kiểm thử).
    4. GV viết tiếp prompt lần 2 để bổ sung tính năng ➔ Trình bày cách lặp liên tục thay vì viết 1 prompt hoàn hảo.

### BUỔI 2: VIBE CODING CẤP 2 - WORKFLOW CHUYÊN NGHIỆP VỚI IDE
*   **Demo 3 tình huống với Cursor**:
    1. *Thêm tính năng*: Nhấp `Cmd/Ctrl + I` (Composer), yêu cầu AI viết thêm một nút bấm hiển thị thông tin tác giả.
    2. *Sửa lỗi*: Mở Inspect Console trên Chrome, tạo ra một lỗi nhỏ (gọi sai tên biến). Trình chiếu lỗi đỏ, copy lỗi dán vào Cursor Chat panel (`Cmd/Ctrl + L`) và hỏi AI để sửa.
    3. *Giải thích code*: Bôi đen đoạn mã JavaScript vừa sinh ra, bấm `Cmd/Ctrl + L` yêu cầu AI giải thích cấu trúc.
*   **Demo tích hợp Local Storage**:
    * GV mở Composer (`Cmd/Ctrl + I`), sử dụng tag `@App.tsx` nạp file code chính.
    * Prompt: *"Hãy sửa code để lưu toàn bộ dữ liệu người dùng nhập vào Local Storage của trình duyệt. Đảm bảo F5 không mất dữ liệu."*
    * GV tải lại trang web trước lớp học để kiểm tra.

### BUỔI 3: VIBE CODING CẤP 3 - TƯ DUY SẢN PHẨM CHUYÊN NGHIỆP
*   **Hướng dẫn quy trình 4 lớp thực tế**:
    *   *Lớp 1 (Spec-Driven Development - SDD)*: Hướng dẫn gõ lệnh `/to-prd` để sinh tài liệu đặc tả PRD từ ý tưởng thô của 3 đề tài AI Agent Capstone. Nhấn mạnh phương pháp **Spec-Driven Development (SDD)**: thay vì nhảy vào prompt viết code ngay, hãy viết tài liệu đặc tả chi tiết về (1) Tính năng (Features), (2) Luồng người dùng (User Flows), (3) Cấu trúc dữ liệu (Data Structure), và (4) Các quy tắc quan trọng (Important Rules). Cung cấp tài liệu này cho AI ở đầu mỗi phiên để AI luôn có bức tranh toàn cảnh. Nhấn mạnh thêm nguyên tắc **Lập kế hoạch trước khi code (Plan before you Code)**: luôn lập kế hoạch rõ ràng trước khi code, định hình MVP, chia nhỏ các giai đoạn, cung cấp ví dụ trực quan (mockup/screenshots/code mẫu) và **đi từng bước nhỏ (Work step by step)**, hoàn thiện từng tính năng một thay vì build tất cả cùng lúc để gỡ lỗi dễ dàng nhất.
    *   *Lớp 2 (Plan)*: GV mở Composer, nạp `@docs/PRD.md` ở chế độ **Plan Mode** và yêu cầu đề xuất kế hoạch thực thi chi tiết.
    *   *Lớp 3 (Context)*: Tạo file `CLAUDE.md` quy định Styling và các Coding Preferences (ví dụ: *"Luôn sử dụng CSS nội tuyến, không sử dụng thư viện ngoài"*). Giảng viên giải thích lý do lựa chọn các Tech Stack phổ biến (React, Next.js, Python, Tailwind) thay vì tech stack ngách để AI hoạt động tốt nhất và tránh sinh lỗi. Hướng dẫn viết rõ Coding Preferences trước khi code để AI không tự ý chọn, yêu cầu AI giữ code nhỏ gọn, chia thành nhiều file component (modular) thay vì gộp chung một file lớn, và tổ chức refactoring dọn dẹp codebase định kỳ cùng AI.
    *   *Lớp 4 (Review & Rollback)*: GV demo cố ý prompt sai làm hỏng app ➔ Hướng dẫn học viên mở tab Source Control, bấm **Discard Changes** để rollback.
*   **Kịch bản Giải đáp thắc mắc (Q&A)**:
    1. Trả lời câu hỏi **Lập trình Game & Unity**: Giải thích AI có thể sinh code game JS/C# rất tốt nhưng nên bắt đầu từ Web Game 2D để hiểu logic Game Loop.
    2. Trả lời câu hỏi **AI thay thế Coder**: AI là lập trình viên tập sự; con người là kiến trúc sư định hướng, thiết kế hệ thống.
    3. Trả lời câu hỏi **Tối ưu Token**: Nhắc học viên không tag vô tội vạ, viết PRD ngắn gọn và chia file modular.
    4. Trả lời câu hỏi **Người mới học & Gỡ lỗi**: Demo việc copy lỗi Inspect Console đưa cho AI sửa lỗi và cách dùng Git rollback để an toàn.
*   **Kịch bản Pitching Upsell (Cuối buổi học)**:
    1.  GV/Mentor mở giao diện dự án AI Resume Screener thô đang chạy Local Storage trên máy.
    2.  Nói: *"Sản phẩm rất tốt, nhưng dữ liệu này chỉ lưu trên máy cá nhân của bạn. Nếu bạn muốn xây dựng nó thành dịch vụ bán ra thị trường, bạn cần một Cơ sở dữ liệu đám mây (Database), chức năng cho khách hàng Đăng nhập (Auth), và Deploy tên miền riêng."*
    3.  GV thực hiện live demo cực nhanh trong 5 phút: Kết nối app với **Supabase Database**, tải một bản ghi CV lên và xem dữ liệu nhảy trực tiếp trên Supabase Console.
    4.  Mở slide lộ trình giới thiệu khóa học **Vibe Coding Full-Stack 10 Phần** nâng cao của CodeGym để kêu gọi đăng ký tiếp.

---
*(Hết tài liệu giáo án Master)*
