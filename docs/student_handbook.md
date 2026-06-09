# CẨM NANG HỌC VIÊN & BẢNG TRA CỨU MASTER (STUDENT MASTER HANDBOOK) — VIBE CODING 101

Cuốn cẩm nang này là tài liệu hướng dẫn học tập, thực hành và tra cứu nhanh toàn diện dành cho học viên tham gia khóa học **Vibe Coding 101** (tập trung vào chương trình 3 buổi học cốt lõi).

---

## 📅 MỤC LỤC CHI TIẾT
1. [PHẦN 1: Chi tiết 3 buổi học và hướng dẫn thực hành Lab](#phan-1-chi-tiet-3-buoi-hoc-va-huong-dan-thuc-hanh-lab)
2. [PHẦN 2: Phao cứu hộ - Thoát khỏi vòng lặp sửa lỗi (Fix Loop) của AI](#phan-2-phao-cuu-ho-thoat-khoi-vong-lap-sua-loi-fix-loop-cua-ai)
3. [PHẦN 3: Danh sách ý tưởng & Bảng kiểm sản phẩm dự án (Project Checklist)](#phan-3-danh-sach-y-tuong-va-bang-kiem-san-pham-du-an-project-checklist)
4. [PHẦN 4: Mẫu prompt phỏng vấn & Thiết kế sản phẩm (BA/PM/Architect Role)](#phan-4-mau-prompt-phong-van-thiet-ke-san-pham-bapmarchitect-role)
5. [PHẦN 5: Phụ lục tra cứu nhanh phím tắt & Mẫu prompt Cursor IDE](#phan-5-phu-luc-tra-cuu-nhanh-phim-tat-mau-prompt-cursor-ide)
6. [PHẦN 6: Tài nguyên tham khảo toàn cầu & Lộ trình học tiếp theo](#phan-6-tai-nguyen-tham-khao-toan-cau-lo-trinh-hoc-tiep-theo)

---

## 📅 PHẦN 1: CHI TIẾT 3 BUỔI HỌC & HƯỚNG DẪN THỰC HÀNH LAB

```mermaid
graph TD
    B1[Buổi 1: Vibe Coding Cấp 1<br>Ý tưởng ➔ MVP thô] -->|Lab 1| L1[Áp dụng vòng lặp 5 bước<br>Dựng MVP thô trên v0/Lovable]
    B2[Buổi 2: Vibe Coding Cấp 2<br>Làm chủ Cursor & Local Storage] -->|Lab 2| L2[Cài Cursor, giải quyết 3 tình huống<br>Prompt tích hợp Local Storage]
    B3[Buổi 3: Vibe Coding Cấp 3<br>Tư duy sản phẩm & 4 lớp] -->|Lab 3| L3[Áp dụng quy trình 4 lớp thô<br>Build giao diện AI Agent Capstone]
```

### 🏫 Buổi 1 - Vibe Coding cấp 1: Từ ý tưởng đến sản phẩm đầu tiên
*   **Mục tiêu**: Hiểu rõ triết lý Vibe Coding (Con người chỉ đạo ➔ AI thực thi), làm chủ tư duy Vibe Coder (Coi AI là Junior Developer để đối thoại liên tục, dịch chuyển vai trò sang điều phối và chỉ đạo thay vì ghi nhớ cú pháp), nắm vững vòng lặp 5 bước cốt lõi và tự xây dựng ứng dụng web cá nhân đầu tiên.
*   **Hướng dẫn thực hành Lab 1**:
    1.  **Chọn đề bài**: Chọn một ý tưởng sản phẩm cá nhân từ Phần 3 (Ví dụ: *LingoCard* học từ vựng, *Habit Tracker* theo dõi thói quen, *Pomodoro* quản lý thời gian tập trung, hoặc *Gym Dashboard* quản lý giáo án tập).
    2.  **Mô tả tính năng (Prompt)**: Viết yêu cầu bằng tiếng Việt tự nhiên rõ ràng.
        *   *Ví dụ*: *"Hãy tạo một ứng dụng lật thẻ (flashcard) học từ vựng tiếng Anh tên là LingoCard. Có ô nhập từ mới (English và nghĩa Tiếng Việt), danh sách các thẻ từ vựng hiển thị trực quan. Khi click vào thẻ thì lật mặt để xem nghĩa."*
    3.  **Thực thi (Execute)**: Dán prompt vào công cụ sinh giao diện (v0.dev hoặc Lovable.dev) và để AI tự động xây dựng sản phẩm thô.
    4.  **Kiểm thử (Test)**: Chạy thử ứng dụng trên môi trường preview, nhấn thử các nút bấm xem các chức năng hoạt động đúng logic không.
    5.  **Lặp & Mở rộng (Iterate)**: Nhập tiếp prompt để bổ sung tính năng hoặc điều chỉnh giao diện (Ví dụ: màu sắc Sleek Dark Mode, bo góc thẻ).

### 🏫 Buổi 2 - Vibe Coding cấp 2: Workflow chuyên nghiệp với IDE
*   **Mục tiêu**: Cài đặt Cursor IDE, làm chủ các tính năng cốt lõi (Chat panel, Composer, `@` context tags, Ask vs Agent mode) và tích hợp lưu trữ dữ liệu bền vững qua Local Storage.
*   **Hướng dẫn thực hành Lab 2**:
    1.  **Cài đặt Cursor**: Mở thư mục dự án của bạn trong Cursor.
    2.  **Thực hành 3 tình huống căn bản với Cursor**:
        *   **Thêm tính năng**: Dùng Composer (`Cmd/Ctrl + I` ở chế độ Agent) yêu cầu AI thêm một tính năng nhỏ (ví dụ: nút lọc danh sách thẻ đã thuộc).
        *   **Sửa lỗi**: Mở Inspect Chrome ➔ tab **Console**. Copy lỗi đỏ dán vào Cursor Chat (`Cmd/Ctrl + L`) để hỏi AI cách sửa.
        *   **Giải thích code**: Bôi đen một đoạn mã nguồn, bấm `Cmd/Ctrl + L` và yêu cầu AI giải thích bằng tiếng Việt.
    3.  **Tích hợp Local Storage**:
        *   Sử dụng phím `@` nạp file code chính (ví dụ `@App.tsx`) vào ngữ cảnh.
        *   Dùng Composer gõ prompt: *"Hãy sửa mã nguồn để lưu trữ danh sách dữ liệu vào Local Storage của trình duyệt. Đảm bảo khi người dùng F5 reload lại trang, dữ liệu đã nhập không bị mất."*
        *   Kiểm thử: F5 trang web và xác nhận dữ liệu vẫn còn nguyên vẹn.

### 🏫 Buổi 3 - Vibe Coding cấp 3: Tư duy sản phẩm chuyên nghiệp
*   **Mục tiêu**: Áp dụng Workflow 4 lớp (Spec-Driven Development (SDD) ➔ Plan ➔ Context ➔ Review & Iterate) để xây dựng mockup giao diện + CMS Admin giả lập cho một dịch vụ AI Agent thực tế, lưu trữ dữ liệu qua Local Storage.
*   **Hướng dẫn thực hành Lab 3**:
    1.  **Lớp 1: Spec-Driven Development - SDD (Đặc tả)**: Tạo file `/docs/PRD.md`. Điền ý tưởng thô và dùng lệnh `/to-prd` để AI sinh cấu trúc tài liệu. Hãy đảm bảo tài liệu mô tả đầy đủ: (1) Tính năng (Features), (2) Luồng người dùng (User Flows), (3) Cấu trúc dữ liệu (Data Structure), và (4) Quy tắc quan trọng (Important Rules). Chọn 1 trong 3 đề tài dự án tốt nghiệp AI Agent ở Phần 3.
    2.  **Lớp 2: Plan (Lập kế hoạch trước khi code)**: Mở Composer, prompt: *"Hãy đọc tài liệu `@docs/PRD.md` và đề xuất kế hoạch thực hiện từng bước (Step-by-step plan) để xây dựng ứng dụng. ĐỪNG sửa code vội, hãy trả lời bằng kế hoạch chi tiết trước."*
    3.  **Lớp 3: Context (Quản lý bối cảnh dài hạn)**: Tạo file `CLAUDE.md` ở thư mục gốc để lưu trữ quy tắc styling (ví dụ: Sleek Dark Mode, Tailwind/CSS) và câu lệnh run dev.
    4.  **Lớp 4: Review & Iterate (Đọc soát và kiểm soát phiên bản)**: Chuyển Composer sang chế độ Agent, yêu cầu AI code. Review kỹ mã nguồn AI sinh ra trước khi Accept. Nếu AI sửa làm hỏng code (Fix Loop), bấm **Discard Changes** ở tab Source Control để rollback.

---

## 🚨 PHẦN 2: PHAO CỨU HỘ — THOÁT KHỎI VÒNG LẶP SỬA LỖI (FIX LOOP) CỦA AI

Khi prompt AI sửa lỗi mà ứng dụng phát sinh thêm lỗi mới hoặc giao diện bị hỏng nặng hơn:
1.  **DỪNG LẠI NGAY LẬP TỨC** nếu AI sửa lỗi không thành công sau **3 lần thử**.
2.  **Git Rollback (Discard Changes)**:
    *   Mở tab **Source Control** (biểu tượng nhánh cây ở lề bên trái của Cursor).
    *   Xem danh sách các file bị chỉnh sửa. Di chuột vào file bị sửa hỏng, click biểu tượng mũi tên xoay ngược (**Discard Changes**).
    *   Xác nhận khôi phục file. Trình duyệt của bạn sẽ hoạt động tốt trở lại như lúc chưa bị hỏng.
3.  **Điều chỉnh bối cảnh**: Xem lại tài liệu PRD hoặc tệp `CLAUDE.md`, nạp thêm file ngữ cảnh chuẩn xác hơn bằng tag `@` trước khi thử prompt lại một lần nữa.

### 🚨 LỰA CHỌN TECH STACK & QUY TẮC VIẾT CODE CỐT LÕI (TECH STACK & CODING PREFERENCES)

Để tránh dự án bị mất kiểm soát và giảm thiểu tối đa lỗi do AI sinh ra, học viên cần tuân thủ các quy tắc vàng dưới đây:
*   **Lựa chọn Tech Stack phổ biến (Popular Tech Stack)**: AI hoạt động tốt nhất với các công nghệ phổ biến như **React, Next.js, Python, và Tailwind CSS**. Tránh sử dụng các tech stack ngách (niche) vì AI có ít dữ liệu huấn luyện, dễ phát sinh lỗi ngớ ngẩn. Hãy đi theo số đông!
*   **Khai báo Coding Preferences rõ ràng**: Luôn viết sẵn các quy chuẩn lập trình của bạn (style CSS, kiến trúc thư mục, quy tắc đặt tên) và cung cấp cho AI trước khi bắt đầu code (thông qua tệp `CLAUDE.md` hoặc `.cursorrules`). Nếu bạn không chỉ rõ, AI sẽ tự đưa ra các quyết định ngẫu nhiên và chắp vá.
*   **Giữ code nhỏ gọn & Modular (Small & Modular Code)**: Luôn yêu cầu AI chia nhỏ code thành các component/tệp tin riêng lẻ. AI luôn có xu hướng nhồi nhét tất cả code vào một file duy nhất nếu bạn để mặc nó làm, gây quá tải bối cảnh (context window) và cực kỳ khó debug.
*   **Thực hiện Refactoring định kỳ**: Hãy thường xuyên rà soát lại toàn bộ codebase, yêu cầu AI kiểm tra cấu trúc mã nguồn để làm sạch, tối ưu hóa và dọn dẹp các đoạn code thừa (refactoring sessions). Nếu bỏ qua bước này, codebase sẽ nhanh chóng phình to và trở nên không thể cứu vãn.

---

## 💡 PHẦN 3: DANH SÁCH Ý TƯỞNG & BẢNG KIỂM SẢN PHẨM DỰ ÁN (PROJECT CHECKLIST)

### 1. Ý tưởng dự án cá nhân (Dành cho Buổi 1 - Buổi 2)
*   **LingoCard (Học từ vựng)**: Cho phép thêm từ, lật thẻ xem nghĩa, đánh dấu đã thuộc, lưu Local Storage.
*   **Habit Tracker (Theo dõi thói quen)**: Checklist thói quen hàng ngày, tính chuỗi streak hoàn thành, lưu Local Storage.
*   **Pomodoro (Đồng hồ đếm ngược)**: Đếm ngược 25 phút/5 phút nghỉ ngơi, đếm số phiên hoàn thành, lưu Local Storage.
*   **Gym Dashboard (Quản lý giáo án tập)**: Theo dõi set tập/rep, Rest Timer 60s giữa các set, lưu Local Storage.

### 2. Ý tưởng dự án tốt nghiệp AI Agent Capstone (Dành cho Buổi 3)
Học viên chọn 1 trong các đề tài dưới đây để thiết kế và vibe code giao diện dashboard + CMS quản trị giả lập (Client-side / Local Storage):

#### 📋 Đề tài A: AI Resume Screening Assistant (Lọc CV tự động cho HR)
*   *Mô tả*: Trang chủ giới thiệu dịch vụ lọc CV bằng AI. Trang CMS Admin cho phép HR dán thông tin ứng viên (hoặc giả lập nút upload CV), hệ thống hiển thị bảng danh sách ứng viên với các cột: Tên ứng viên, Vị trí ứng tuyển, Điểm số AI (Match Score 0-100), Nhận xét của AI, Trạng thái (Đạt / Loại).
*   *Lưu trữ*: Dữ liệu danh sách ứng viên được lưu bền vững qua Local Storage.

#### 📈 Đề tài B: CRM Smart Lead Scorer (Chấm điểm khách hàng tiềm năng)
*   *Mô tả*: Trang chủ chứa biểu mẫu thu thập thông tin lead (Ngân sách, Quy mô công ty). Trang CMS Admin dành cho Sales hiển thị danh sách khách hàng và tự động chấm điểm độ nóng của lead dựa trên logic client-side (ví dụ: Ngân sách > $10,000 = Hot Lead, hiển thị nhãn đỏ nổi bật). Cho phép lọc danh sách theo điểm số.
*   *Lưu trữ*: Dữ liệu leads được lưu bền vững qua Local Storage.

#### 🎓 Đề tài C: Virtual AI Tutor (Trợ lý học từ vựng tương tác)
*   *Mô tả*: Trang chủ học tập hiển thị các flashcard từ vựng. Người dùng có ô nhập câu dịch tiếng Anh để giả lập AI chấm điểm đúng/sai ngay lập tức. Trang CMS quản trị cho phép học viên tự thêm từ vựng mới và thống kê số ngày học liên tục (streak count).
*   *Lưu trữ*: Dữ liệu từ vựng và số phiên học tập được lưu qua Local Storage.

#### 💍 Đề tài D: AI Wedding Studio Manager (Gợi ý cho Nguyễn Đức Hải)
*   *Mô tả*: Trang chủ giới thiệu studio áo cưới. Trang CMS cho phép quản lý lịch chụp hình của các cặp đôi, trạng thái thử váy cưới, thanh toán, và gợi ý tự động từ AI về gói dịch vụ phù hợp dựa trên ngân sách và địa điểm chụp.
*   *Lưu trữ*: Lưu lịch trình và thông tin khách hàng qua Local Storage.

#### 🎨 Đề tài E: Creative Banner Ads Studio (Gợi ý cho Lương Trần Thắng)
*   *Mô tả*: Trang quản trị cho designer nhập thông điệp marketing và kích thước banner mong muốn, hiển thị danh mục banner mẫu được thiết kế sẵn. Tích hợp giao diện giả lập AI sinh bố cục/màu sắc banner dựa trên tone giọng thương hiệu.
*   *Lưu trữ*: Lưu lịch sử các thiết kế banner đã tạo qua Local Storage.

#### 📖 Đề tài F: Research & Study Assistant Tool (Gợi ý cho Văn Bá Duy Nam)
*   *Mô tả*: Trang chủ cho phép học sinh dán đề tài NCKH hoặc tài liệu cần tóm tắt. Giao diện hiển thị các thẻ ghi chú thông tin quan trọng do AI lọc ra, cho phép tạo danh sách check các nguồn tham khảo (citation tracker) và phân chia các giai đoạn nghiên cứu.
*   *Lưu trữ*: Lưu các ghi chú nghiên cứu và danh mục tài liệu tham khảo qua Local Storage.

---

## 💬 PHẦN 4: MẪU PROMPT PHỎNG VẤN & THIẾT KẾ SẢN PHẨM (BA/PM/ARCHITECT ROLE)

Sao chép toàn bộ mẫu prompt dưới đây dán vào Cursor Chat (`Cmd/Ctrl + L`) hoặc Claude để AI hỗ trợ bạn phỏng vấn làm rõ yêu cầu theo phương pháp **Spec-Driven Development (SDD)** và sinh tài liệu đặc tả PRD cho dự án tốt nghiệp ở Buổi 3:

```text
Tôi là học viên lập trình Vibe Coding 101.
Tôi muốn xây dựng sản phẩm AI Agent tên là: [ĐIỀN TÊN SẢN PHẨM Ở ĐÂY]

Bạn hãy đóng vai trò là một chuyên gia BA/PM/Solution Architect theo phương pháp Spec-Driven Development (SDD).
Nhiệm vụ của bạn:
1. KHÔNG viết code hay thiết kế giao diện ngay lập tức.
2. Hãy đặt cho tôi từng câu hỏi một (mỗi lần chỉ hỏi 1 câu) để làm rõ các khía cạnh SDD sau:
   - Features: 3 tính năng cốt lõi của MVP.
   - User Flows: Các luồng trải nghiệm và hành động của người dùng trên ứng dụng.
   - Data Structure: Cấu trúc dữ liệu cần lưu trữ bằng Local Storage.
   - Important Rules: Các quy tắc, logic nghiệp vụ quan trọng bắt buộc phải tuân theo.
3. Sau khi tôi trả lời hết câu hỏi, hãy tự động xuất ra tài liệu đặc tả PRD hoàn chỉnh theo định dạng markdown và lưu tại tệp /docs/PRD.md, bao gồm đầy đủ 4 phần: Features, User Flows, Data Structure, và Important Rules. Ngoài ra cung cấp 1 prompt tối ưu cho v0/Lovable để sinh giao diện.

Bắt đầu bằng câu hỏi đầu tiên.
```

---

## ⌨️ PHẦN 5: PHỤ LỤC TRA CỨU NHANH PHÍM TẮT & MẪU PROMPT CURSOR IDE

### 1. Bảng phím tắt Cursor IDE cốt lõi
*   **Mở Chat Panel (`Cmd/Ctrl + L`)**: Hỏi đáp, giải thích mã nguồn ở chế độ **Ask**.
*   **Mở Composer (`Cmd/Ctrl + I`)**: Sửa đổi đa file ở chế độ **Agent**.
*   **Nạp Ngữ cảnh (`@`)**: Gõ `@Files` hoặc `@Folders` để nạp tệp code vào bối cảnh cho AI.
*   **Inspect Console (`Cmd + Option + I` / `Ctrl + Shift + I`)**: Mở công cụ Chrome debug tìm lỗi đỏ.

### 2. Các mẫu prompt Cursor IDE hữu ích
*   *Prompt viết code Local Storage*:
    > *"Hãy sửa logic trong `@App.tsx` để lưu toàn bộ danh sách dữ liệu người dùng nhập vào Local Storage của trình duyệt. Đảm bảo khi F5 tải lại trang, dữ liệu vẫn được giữ nguyên."*
*   *Prompt sửa lỗi từ Console*:
    > *"Trình duyệt báo lỗi màu đỏ này: [dán lỗi]. Hãy xem file `@App.tsx` và đề xuất cách sửa."*
*   *Prompt bắt AI lên kế hoạch trước khi code (Plan Mode)*:
    > *"Hãy đọc tài liệu đặc tả Spec-Driven Development tại `@docs/PRD.md` và viết kế hoạch thực thi từng bước (Implementation Plan). Đừng sinh code ngay, hãy chờ tôi duyệt kế hoạch trước."*

---

## 🌐 PHẦN 6: TÀI NGUYÊN THAM KHẢO TOÀN CẦU & LỘ TRÌNH HỌC TIẾP THEO

### 1. Tài nguyên học tập quốc tế
*   **[Ashish Patel 500 AI Agents Projects](https://github.com/ashishpatel26/500-AI-Agents-Projects)**: Thư viện tổng hợp kịch bản sử dụng AI Agent thực tế doanh nghiệp để tìm kiếm ý tưởng.
*   **[Datawhale Easy-Vibe](https://github.com/datawhalechina/easy-vibe)**: Tài liệu học tập Vibe Coding mã nguồn mở lớn nhất thế giới.
*   **[Matt Pocock Skills](https://github.com/mattpocock/skills)**: Thư viện các kỹ năng điều phối Agent chuyên nghiệp.

### 🚀 Lộ trình Upsell: Vibe Coding Full-Stack 10 Phần
Sau khi hoàn thành ứng dụng giả lập Local Storage ở khóa học này, học viên có thể nâng cấp sản phẩm của mình lên phiên bản chạy thực tế qua khóa học **Full-Stack nâng cao** với các nội dung chính:
1.  **Thiết kế Database đám mây**: Thay thế Local Storage bằng cơ sở dữ liệu **Supabase (PostgreSQL)** để lưu trữ tập trung.
2.  **Hệ thống Auth bảo mật**: Tạo logic Đăng ký/Đăng nhập người dùng bằng email/mật khẩu qua Supabase Auth.
3.  **API & Logic Backend**: Lập trình đồng bộ dữ liệu CMS Admin tự động cập nhật lên trang Landing Page công khai.
4.  **Publish Custom Domain**: Hướng dẫn deploy ứng dụng lên host và cấu hình bản ghi DNS để trỏ tên miền thương hiệu riêng.
