# CẨM NANG HỌC VIÊN & BẢNG TRA CỨU MASTER (STUDENT MASTER HANDBOOK) — VIBE CODING 101

Cuốn cẩm nang này là tài liệu hướng dẫn học tập, thực hành và tra cứu nhanh toàn diện dành cho học viên tham gia khóa học **Vibe Coding 101**.

---

## 📅 MỤC LỤC CHI TIẾT
1. [PHẦN 1: Chi tiết 3 buổi học và hướng dẫn thực hành Lab](#phan-1-chi-tiet-3-buoi-hoc-va-huong-dan-thuc-hanh-lab)
2. [PHẦN 2: Phao cứu hộ - Thoát khỏi vòng lặp sửa lỗi (Fix Loop) của AI](#phan-2-phao-cuu-ho-thoat-khoi-vong-lap-sua-loi-fix-loop-cua-ai)
3. [PHẦN 3: Danh sách ý tưởng & Bảng kiểm sản phẩm dự án (Project Checklist)](#phan-3-danh-sach-y-tuong-va-bang-kiem-san-pham-du-an-project-checklist)
4. [PHẦN 4: Mẫu prompt phỏng vấn & Thiết kế sản phẩm (BA/PM/Architect Role)](#phan-4-mau-prompt-phong-van-va-thiet-ke-san-pham-bapmarchitect-role)
5. [PHẦN 5: Phụ lục tra cứu nhanh phím tắt & Mẫu prompt Cursor IDE](#phan-5-phu-luc-tra-cuu-nhanh-phim-tat-va-mau-prompt-cursor-ide)
6. [PHẦN 6: Tài nguyên tham khảo toàn cầu](#phan-6-tai-nguyen-tham-khao-toan-cau)

---

## 📅 PHẦN 1: CHI TIẾT 3 BUỔI HỌC & HƯỚNG DẪN THỰC HÀNH LAB

```mermaid
graph TD
    B1[Buổi 1: Vibe Coding Cấp 1<br>Ý tưởng ➔ Sản phẩm thô] -->|Lab 1| L1[Áp dụng vòng lặp 5 bước<br>Build ứng dụng cá nhân đầu tay]
    B2[Buổi 2: Vibe Coding Cấp 2<br>Làm chủ Cursor & Local Storage] -->|Lab 2| L2[Cài Cursor, Giải quyết 3 tình huống<br>Build app lưu dữ liệu trình duyệt]
    B3[Buổi 3: Vibe Coding Cấp 3<br>Tư duy sản phẩm chuyên nghiệp] -->|Lab 3| L3[Áp dụng quy trình 4 lớp<br>Viết PRD, Plan Mode & CLAUDE.md]
```

### 🏫 Buổi 1 - Vibe Coding cấp 1: Từ ý tưởng đến sản phẩm đầu tiên

#### 🎯 Mục tiêu
Hiểu rõ triết lý Vibe Coding (Con người chỉ đạo ➔ AI thực thi), nắm vững vòng lặp 5 bước cốt lõi và tự xây dựng ứng dụng web cá nhân đầu tiên.

#### 📝 Hướng dẫn thực hành Lab
1.  **Chọn đề bài**: Chọn một ý tưởng sản phẩm cá nhân từ Phần 3 (Ví dụ: *LingoCard* học từ vựng, *Habit Tracker* theo dõi thói quen, *Pomodoro* quản lý thời gian tập trung, hoặc *Gym Dashboard* quản lý giáo án tập).
2.  **Mô tả tính năng (Prompt)**: Viết yêu cầu bằng tiếng Việt tự nhiên rõ ràng.
    *   *Ví dụ*: *"Hãy tạo một ứng dụng lật thẻ (flashcard) học từ vựng tiếng Anh tên là LingoCard. Có ô nhập từ mới (English và nghĩa Tiếng Việt), danh sách các thẻ từ vựng hiển thị trực quan. Khi click vào thẻ thì lật mặt để xem nghĩa."*
3.  **Thực thi (Execute)**: Dán prompt vào công cụ sinh giao diện (v0.dev hoặc Lovable.dev) và để AI tự động xây dựng sản phẩm thô.
4.  **Kiểm thử (Test)**: Chạy thử ứng dụng trên môi trường preview, nhấn thử các nút bấm xem các chức năng hoạt động đúng logic không.
5.  **Lặp & Mở rộng (Iterate)**: Nhập tiếp prompt để bổ sung tính năng hoặc điều chỉnh giao diện.
    *   *Ví dụ prompt lần 2*: *"Hãy trang trí giao diện sang trọng hơn với gam màu Sleek Dark Mode. Thêm nút 'Đã thuộc' màu xanh lá để học viên đánh dấu từ vựng."*

#### 📸 Sản phẩm nộp (Buổi 1)
*   **01 Link chạy thử (Preview)** của ứng dụng cá nhân hoạt động tương tác thô trên trình duyệt.

---

### 🏫 Buổi 2 - Vibe Coding cấp 2: Workflow chuyên nghiệp với IDE

#### 🎯 Mục tiêu
Cài đặt Cursor IDE, làm chủ các tính năng cốt lõi (Chat panel, Composer, `@` context tags, Ask vs Agent mode) và tích hợp lưu trữ dữ liệu bền vững qua Local Storage.

#### 📝 Hướng dẫn thực hành Lab
1.  **Cài đặt Cursor**: Tải và cài đặt Cursor IDE trên máy tính. Mở thư mục dự án của bạn trong Cursor.
2.  **Thực hành 3 tình huống căn bản với Cursor**:
    *   **Thêm tính năng**: Dùng Composer (`Cmd/Ctrl + I` ở chế độ Agent) yêu cầu AI thêm một tính năng nhỏ (ví dụ: nút lọc danh sách thẻ đã thuộc).
    *   **Sửa lỗi**: Mở trình duyệt web ➔ Nhấp chuột phải chọn **Inspect (Kiểm tra)** ➔ tab **Console**. Nếu có dòng chữ màu đỏ báo lỗi, copy lỗi đó dán vào Cursor Chat (`Cmd/Ctrl + L`) để hỏi AI nguyên nhân và cách khắc phục.
    *   **Giải thích code**: Bôi đen một đoạn mã nguồn, bấm `Cmd/Ctrl + L` và gõ *"Hãy giải thích hoạt động của đoạn mã này bằng tiếng Việt ngắn gọn."*
3.  **Tích hợp lưu trữ dữ liệu (Local Storage)**:
    *   Sử dụng phím `@` để nạp file code chính (ví dụ `@App.tsx`) vào ngữ cảnh.
    *   Dùng Composer (`Cmd/Ctrl + I` chế độ Agent) viết prompt: *"Hãy sửa mã nguồn để lưu trữ danh sách từ vựng vào Local Storage của trình duyệt. Đảm bảo khi người dùng tải lại trang (F5), dữ liệu đã nhập không bị mất."*
    *   Kiểm thử: F5 trang web và xác nhận dữ liệu vẫn còn nguyên vẹn.

#### 📸 Sản phẩm nộp (Buổi 2)
*   **01 Link chạy thử ứng dụng** đã tích hợp tính năng lưu Local Storage bền vững.

---

### 🏫 Buổi 3 - Vibe Coding cấp 3: Tư duy sản phẩm chuyên nghiệp

#### 🎯 Mục tiêu
Nâng cấp tư duy từ "Vibe Code tự do" lên quy trình phát triển sản phẩm chuyên nghiệp có kỷ luật bằng cách áp dụng Workflow 4 lớp (PRD ➔ Plan ➔ Context ➔ Review & Iterate).

#### 📝 Hướng dẫn thực hành Lab
1.  **Lớp 1: PRD/Spec (Viết Đặc tả ngắn)**:
    *   Tạo file `PRD.md` nằm trong thư mục `/docs/PRD.md` của dự án.
    *   Viết đặc tả ngắn gọn mô tả tính năng muốn phát triển tiếp theo (ví dụ: tính năng tính điểm tiến độ học tập).
    *   *Mẹo*: Bạn có thể sử dụng prompt mẫu thiết kế sản phẩm ở Phần 4 để AI hỗ trợ viết tài liệu PRD chuyên nghiệp.
2.  **Lớp 2: Plan (Lập kế hoạch trước khi code)**:
    *   Mở Composer (`Cmd/Ctrl + I`), chuyển sang chế độ **Plan Mode** (nếu có) hoặc prompt: *"Hãy đọc tài liệu `@docs/PRD.md` và đề xuất kế hoạch thực hiện từng bước (Step-by-step plan) để thêm tính năng tính điểm. ĐỪNG sửa code vội, hãy trả lời bằng kế hoạch chi tiết trước."*
    *   Đọc và duyệt kế hoạch của AI. Khi đã đồng ý, chuyển sang bước tiếp theo.
3.  **Lớp 3: Context (Quản lý bối cảnh dài hạn)**:
    *   Tạo file `CLAUDE.md` ở thư mục gốc của dự án.
    *   Ghi vào file các chỉ dẫn quan trọng của dự án (ví dụ: lệnh khởi chạy dự án, phong cách viết CSS, các quy tắc đặt tên biến).
4.  **Lớp 4: Review & Iterate (Đọc soát và kiểm soát phiên bản)**:
    *   Chuyển Composer sang chế độ Agent, yêu cầu AI thực thi theo kế hoạch đã duyệt.
    *   Trước khi bấm **Accept**, hãy dùng tính năng so sánh file của Cursor để đọc soát (Review) xem AI sửa những gì.
    *   If AI sửa làm hỏng ứng dụng hoặc đi lệch hướng quá 3 lần (Fix Loop), hãy dừng lại và bấm **Discard Changes** ở tab Source Control để rollback mã nguồn về trạng thái chạy tốt gần nhất.

#### 📸 Sản phẩm nộp (Buổi 3)
*   **01 Hồ sơ dự án (Project Portfolio)** hoàn chỉnh gồm: liên kết mã nguồn sạch, file `/docs/PRD.md`, file `CLAUDE.md` và lịch sử Git an toàn.

---

## 🚨 PHẦN 2: PHAO CỨU HỘ — THOÁT KHỎI VÒNG LẶP SỬA LỖI (FIX LOOP) CỦA AI

Khi prompt AI sửa lỗi mà ứng dụng phát sinh thêm lỗi mới hoặc giao diện bị hỏng nặng hơn:
1.  **DỪNG LẠI NGAY LẬP TỨC** nếu AI sửa lỗi không thành công sau **3 lần thử**.
2.  **Git Rollback (Discard Changes)**:
    *   Mở tab **Source Control** (biểu tượng nhánh cây ở lề bên trái của Cursor).
    *   Xem danh sách các file bị chỉnh sửa. Di chuột vào file bị sửa hỏng, click biểu tượng mũi tên xoay ngược (**Discard Changes**).
    *   Xác nhận khôi phục file. Trình duyệt của bạn sẽ hoạt động tốt trở lại như lúc chưa bị hỏng.
3.  **Điều chỉnh bối cảnh**: Xem lại tài liệu PRD hoặc tệp `CLAUDE.md`, nạp thêm file ngữ cảnh chuẩn xác hơn bằng tag `@` trước khi thử prompt lại một lần nữa.

---

## 💡 PHẦN 3: DANH SÁCH Ý TƯỞNG & BẢNG KIỂM SẢN PHẨM DỰ ÁN (PROJECT CHECKLIST)

### 1. Danh sách đề bài dự án thực hành cá nhân (Xây dựng xuyên suốt 3 Buổi)

Học viên lựa chọn 01 trong các đề bài dưới đây để phát triển làm sản phẩm tốt nghiệp của mình:

#### Đề bài 1: Ứng dụng học từ vựng (LingoCard)
*   **Mô tả**: Ứng dụng lật thẻ (flashcards) giúp học từ mới hiệu quả. Cho phép người dùng thêm từ mới, lật thẻ để xem định nghĩa, và phân loại từ theo trạng thái đã thuộc/chưa thuộc.
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo giao diện hiển thị danh sách từ vựng, có form nhập từ mới (Tiếng Anh & Tiếng Việt) và hiệu ứng click để lật thẻ xem nghĩa.
    *   *Buổi 2 (Cursor & Local Storage)*: Sử dụng Cursor IDE sửa các lỗi phát sinh, bổ sung tính năng lưu từ vựng vào Local Storage để tải lại trang không bị mất từ đã thêm.
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD đặc tả tính năng lọc từ (Đã thuộc / Chưa thuộc), tạo file `CLAUDE.md` lưu trữ cấu trúc dự án và quy tắc CSS Sleek Dark Mode.

#### Đề bài 2: Ứng dụng theo dõi thói quen (Habit Tracker)
*   **Mô tả**: Công cụ thiết lập và theo dõi các thói quen hàng ngày (uống nước, đọc sách, tập thể dục), hiển thị chuỗi ngày hoàn thành liên tục (streak).
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo giao diện danh sách các thói quen cần làm trong ngày, có các ô checkbox để tick hoàn thành và nút thêm thói quen mới.
    *   *Buổi 2 (Cursor & Local Storage)*: Dùng Cursor IDE sửa lỗi cập nhật trạng thái, tích hợp Local Storage để ghi nhận lịch sử hoàn thành thói quen qua các ngày mà không bị mất khi F5.
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD mô tả tính năng tính toán chuỗi ngày hoàn thành liên tục (streak) lớn nhất và hiển thị biểu đồ phần trăm hoàn thành, thực hiện qua Plan Mode của Cursor.

#### Đề bài 3: Ứng dụng quản lý thời gian (Pomodoro)
*   **Mô tả**: Đồng hồ bấm giờ đếm ngược hỗ trợ phương pháp tập trung Pomodoro (25 phút làm việc, 5 phút nghỉ ngơi), ghi nhận số phiên tập trung đã hoàn thành.
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo đồng hồ đếm ngược 25 phút làm việc, có nút Start/Pause/Reset và nút chuyển đổi nhanh sang 5 phút nghỉ ngơi (Short Break).
    *   *Buổi 2 (Cursor & Local Storage)*: Dùng Cursor IDE sửa lỗi bất đồng bộ của Timer, thêm tính năng lưu số phiên tập trung đã hoàn thành vào Local Storage của trình duyệt.
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD đặc tả tính năng tùy chỉnh thời gian làm việc/nghỉ ngơi, sử dụng Plan Mode cấu trúc logic đếm giờ và tạo file `CLAUDE.md` quy định styling.

#### Đề bài 4: Ứng dụng quản lý giáo án tập Gym (Vibe Fitness / Gym Dashboard)
*   **Mô tả**: Công cụ quản lý giáo án tập luyện thể hình (ví dụ: Shoulder Press, Lateral Raise, Triceps Pushdown). Hỗ trợ theo dõi tiến độ hoàn thành các set tập, bộ đếm nhịp thở (tempo) khi thực hiện động tác, đồng hồ đếm ngược nghỉ ngơi giữa các set và lưu nhật ký tập luyện.
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo giao diện danh sách bài tập tập gym, hiển thị chi tiết bài tập được chọn bao gồm thông số (số set, số reps) và các nút bấm ghi nhận hoàn thành từng set tập.
    *   *Buổi 2 (Cursor & Local Storage)*: Sử dụng Cursor IDE sửa lỗi trạng thái hoàn thành set tập, tích hợp Local Storage để lưu trữ tiến độ tập luyện của ngày hôm đó (F5 không mất dữ liệu).
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD đặc tả tính năng bộ đếm nhịp thở (Tempo Guide) theo nhịp (đẩy lên 2s, giữ đỉnh 0s, hạ chậm 3s) và đồng hồ nghỉ ngơi đếm ngược (Rest Timer) 60 giây giữa các set tập.

---

### 2. Bảng kiểm sản phẩm đầu ra (Deliverables Checklist)

Học viên sử dụng checklist này để hoàn thiện và đóng gói sản phẩm nộp sau mỗi buổi học:

#### 🟩 BUỔI 1: Ý TƯỞNG & ỨNG DỤNG CÁ NHÂN ĐẦU TAY
*   [ ] **Sản phẩm 1 (Ý tưởng)**: Xác định rõ ý tưởng ứng dụng cá nhân và viết prompt mô tả tính năng chính bằng tiếng Việt.
*   [ ] **Sản phẩm 2 (Link Preview MVP)**: 01 đường link chạy thử ứng dụng thô được sinh ra từ Lovable.dev hoặc v0.dev.
*   [ ] **Quy trình áp dụng**: Đã thực hành đầy đủ vòng lặp 5 bước (Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp).

#### 🟨 BUỔI 2: CURSOR IDE & LƯU TRỮ DỮ LIỆU
*   [ ] **Sản phẩm 3 (Cài đặt Cursor)**: Mentor xác nhận học viên đã cài đặt thành công Cursor IDE và mở được mã nguồn dự án trên máy.
*   [ ] **Sản phẩm 4 (Giải quyết 3 tình huống)**: Hoàn thành thực hành thêm tính năng nhỏ, sửa lỗi Chrome console và giải thích code trên Cursor Chat.
*   [ ] **Sản phẩm 5 (Tích hợp Local Storage)**: Mã nguồn và link chạy thử ứng dụng đã lưu dữ liệu thành công phía trình duyệt (F5 không mất dữ liệu).
*   [ ] **Quy trình áp dụng**: Sử dụng thành thạo phím tắt Cursor và `@` context tags để dẫn dắt AI viết code lưu trữ.

#### 🟦 BUỔI 3: WORKFLOW 4 LỚP & HỒ SƠ DỰ ÁN (PROJECT PORTFOLIO)
*   [ ] **Sản phẩm 6 (Tài liệu đặc tả - PRD.md)**: 01 file `/docs/PRD.md` mô tả chi tiết yêu cầu của tính năng nâng cao bằng tiếng Việt.
*   [ ] **Sản phẩm 7 (Kế hoạch - Plan)**: Mentor xác nhận học viên có lịch sử sử dụng Plan Mode để lên kế hoạch trước khi Agent thực thi code.
*   [ ] **Sản phẩm 8 (Bộ nhớ dự án - CLAUDE.md)**: 01 file `CLAUDE.md` ở thư mục gốc chứa hướng dẫn chạy lệnh phát triển và các quy tắc styling của dự án.
*   [ ] **Sản phẩm 9 (Kiểm soát Git Rollback)**: Học viên chứng minh được kỹ năng sử dụng Git Discard Changes để khôi phục mã nguồn khi gặp sự cố, thoát bẫy Fix Loop của AI.
*   [ ] **Sản phẩm 10 (Hồ sơ tốt nghiệp)**: Đóng gói và gửi link mã nguồn Github, link chạy thử ứng dụng hoàn thiện và bộ hồ sơ thiết kế.

---

## 💬 PHẦN 4: MẪU PROMPT PHỎNG VẤN & THIẾT KẾ SẢN PHẨM (BA/PM/ARCHITECT ROLE)

Tài liệu này chứa mẫu prompt chuẩn giúp học viên bắt đầu dự án bằng cách yêu cầu AI đóng các vai trò nghiệp vụ (Business Analyst, Product Manager, UX Researcher, Solution Architect) để phỏng vấn, thu thập yêu cầu và tự động thiết kế hồ sơ đặc tả sản phẩm (PRD, User Flow, DB Design, API, Wireframe và prompt cho v0/Lovable/Bolt).

### 📋 Mẫu prompt (Sao chép toàn bộ phần dưới đây)
```text
Tôi là học viên lập trình.

Tôi chỉ có ý tưởng sơ bộ về sản phẩm.

Tên sản phẩm:
[TÔI SẼ ĐIỀN VÀO ĐÂY]

Bạn hãy đóng vai:

* Business Analyst
* Product Manager
* UX Researcher
* Solution Architect

Nhiệm vụ của bạn:

KHÔNG thiết kế giao diện ngay.

KHÔNG viết code ngay.

Hãy phỏng vấn tôi để làm rõ yêu cầu.

Quy tắc:

* Mỗi lần chỉ hỏi 1 câu.
* Chờ tôi trả lời.
* Nếu câu trả lời chưa rõ thì hỏi tiếp.
* Luôn phản biện nếu tôi đưa ra yêu cầu quá phức tạp cho MVP.

Sau khi hoàn thành phỏng vấn:

1. Tạo Product Requirement Document (PRD)

2. Tạo User Persona

3. Tạo User Flow

4. Tạo Danh sách màn hình

5. Tạo Database Design

6. Tạo API Design

7. Tạo Design System

8. Tạo Wireframe mô tả bằng văn bản

9. Tạo prompt hoàn chỉnh cho:

   * Lovable
   * Bolt
   * v0

10. Đề xuất roadmap:

* MVP
* Version 2
* Version 3

Bắt đầu bằng câu hỏi đầu tiên.
```

### 💡 Hướng dẫn sử dụng cho Học viên
1.  **Sao chép prompt**: Copy toàn bộ nội dung trong hộp mã nguồn ở trên.
2.  **Điền tên sản phẩm**: Thay thế phần `[TÔI SẼ ĐIỀN VÀO ĐÂY]` bằng tên sản phẩm thực tế bạn muốn làm (ví dụ: *LingoCard*, *Habit Tracker*, *Pomodoro Focus*, *Gym Dashboard*...).
3.  **Dán vào Chatbot AI**: Sử dụng Claude, ChatGPT, hoặc Cursor Chat (`Cmd/Ctrl + L`).
4.  **Trả lời từng câu hỏi**: Chatbot sẽ đóng vai trò chuyên gia hỏi bạn từng câu hỏi một. Hãy trả lời ngắn gọn, thực tế. AI sẽ tự động phản biện nếu ý tưởng quá phức tạp để xây dựng một MVP (Minimum Viable Product).
5.  **Nhận kết quả đầu ra**: Sau khi làm rõ mọi yêu cầu, AI sẽ tự động xuất ra bộ hồ sơ thiết kế sản phẩm hoàn chỉnh để bạn dùng làm Spec/PRD cho các bước tiếp theo.

---

## ⌨️ PHẦN 5: PHỤ LỤC TRA CỨU NHANH PHÍM TẮT & MẪU PROMPT CURSOR IDE

### 1. Bảng phím tắt Cursor IDE cốt lõi
| Thao tác | Phím tắt macOS | Phím tắt Windows/Linux | Tác dụng | Chế độ khuyên dùng |
| :--- | :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Cmd + L` | `Ctrl + L` | Khung chat với AI bên phải để hỏi đáp hoặc viết code. | **Ask Mode** (Hỏi đáp, giải thích) |
| **Sửa code tại dòng** | `Cmd + K` | `Ctrl + K` | Bôi đen đoạn code cần sửa và yêu cầu AI sửa trực tiếp tại chỗ. | Sửa lỗi nhỏ / Thêm chú thích |
| **Mở Composer** | `Cmd + I` | `Ctrl + I` | Khung Agent Mode thông minh sửa đổi đồng loạt nhiều file. | **Agent Mode** (Thực thi) |
| **Nạp Context (Ngữ cảnh)** | Gõ `@` trong chat | Gõ `@` trong chat | Tag nhanh tệp tin (`@Files`), thư mục (`@Folders`), trang web (`@Web`). | Tất cả các chế độ |
| **Mở File nhanh** | `Cmd + P` | `Ctrl + P` | Tìm kiếm và mở nhanh các file trong dự án bằng cách gõ tên. | Tiết kiệm thời gian tìm file |
| **Đọc lỗi Console** | `Cmd + Option + I` | `Ctrl + Shift + I` | Mở tab Inspect F12 của Chrome, chọn tab **Console** xem lỗi đỏ. | Chẩn đoán lỗi trình duyệt |

### 2. Các mẫu prompt phù hợp cho từng buổi học

#### Buổi 1: Vòng lặp 5 bước
*   **Prompt sinh giao diện thô ban đầu (Lovable / v0)**:
    > *"Hãy tạo một ứng dụng lật thẻ (flashcard) học từ vựng tiếng Anh tên là LingoCard. Giao diện tối giản, hiển thị danh sách các từ vựng đã thêm. Có một form nhập từ mới gồm ô Tiếng Anh và nghĩa Tiếng Việt. Khi click vào một thẻ thì lật thẻ để xem nghĩa."*
*   **Prompt lặp cải tiến giao diện & tính năng**:
    > *"Hãy bổ sung nút 'Đã thuộc' màu xanh lá vào dưới mỗi thẻ từ vựng. Khi người dùng click nút này, hãy đánh dấu thẻ từ vựng đó là đã thuộc và ẩn khỏi danh sách học tập mặc định."*

#### Buổi 2: Cursor IDE & Local Storage
*   **Prompt yêu cầu giải thích mã nguồn**:
    > *(Bôi đen đoạn code cần giải thích)* bấm `Cmd/Ctrl + L` và nhập:
    > *"Hãy giải thích hoạt động của đoạn mã này bằng tiếng Việt ngắn gọn, dễ hiểu cho người mới."*
*   **Prompt sửa lỗi từ Chrome Console**:
    > *(Copy dòng chữ báo lỗi màu đỏ từ Chrome Inspect Console)* bấm `Cmd/Ctrl + L` và nhập:
    > *"Trình duyệt báo lỗi này: [dán lỗi]. Hãy đọc file `@App.tsx` và đề xuất phương án sửa lỗi."*
*   **Prompt cấu hình lưu dữ liệu Local Storage (Composer)**:
    > *"Hãy sửa logic lưu trữ dữ liệu trong `@App.tsx`. Chuyển đổi toàn bộ việc lưu trữ danh sách từ vựng từ bộ nhớ React State thông thường sang lưu dữ liệu vào Local Storage của trình duyệt. Đảm bảo khi người dùng F5 reload lại trang, dữ liệu đã thêm không bị mất."*

#### Buổi 3: Workflow 4 lớp chuyên nghiệp
*   **Prompt yêu cầu AI lập kế hoạch trước khi code (Plan Mode)**:
    > *"Hãy đọc tài liệu `@docs/PRD.md` mô tả tính năng bộ lọc từ vựng theo chữ cái. Đề xuất kế hoạch triển khai từng bước (Implementation Plan). Hãy chỉ rõ các tệp cần tạo mới hoặc sửa đổi. ĐỪNG sinh code ngay lập tức, hãy đợi tôi phê duyệt kế hoạch."*
*   **Prompt thiết lập bộ nhớ dài hạn (CLAUDE.md)**:
    > *"Hãy đọc cấu trúc thư mục hiện tại của dự án này và viết tệp cấu hình `@CLAUDE.md` ở thư mục gốc. Ghi rõ các lệnh khởi chạy dự án (`npm run dev`), quy chuẩn CSS/Styling đang dùng, và cấu trúc thư mục chính để hướng dẫn các AI Agent sau này đọc hiểu nhanh."*

### 3. Ba nguyên tắc vàng để Vibe Code thành công
1.  **Không bao giờ bấm "Accept All" mù quáng**: AI rất giỏi phác thảo cấu trúc lớn nhưng hay mắc các lỗi chi tiết ngớ ngẩn (sai tên biến, sai cấu trúc imports). Luôn cuộn qua màn hình so sánh **Diff** của Cursor để xem các dòng chữ màu đỏ (code cũ bị xóa) và xanh lá (code mới thêm) trước khi bấm **Accept**.
2.  **Rollback (Khôi phục) là phao cứu sinh**: Khi AI đi vào vòng lặp lỗi (sửa lỗi này đẻ ra lỗi khác làm crash ứng dụng): **DỪNG LẠI NGAY LẬP TỨC** nếu đã thử 3 lần không thành công. Hãy bấm Discard Changes ở tab Source Control để khôi phục. *Tuyệt đối không cố gắng prompt sửa tiếp trên đống code đã bị hỏng.*
3.  **Lập kế hoạch trước khi viết code**: Để AI lập kế hoạch (Plan) trước khi bắt tay vào sửa code. Việc rà soát kế hoạch của AI giúp loại bỏ 80% lỗi lạc hướng và sửa nhầm file của AI Agent.

### 4. Phương pháp prompt nâng cao cho học viên
*   **Kỹ thuật phỏng vấn ngược "Grill-Me"**:
    > *"Tôi muốn xây dựng tính năng [tên tính năng]. Hãy đóng vai trò là một Kỹ sư phần mềm cao cấp, sử dụng kỹ thuật 'Grill-me' để hỏi tôi một loạt câu hỏi nhằm làm rõ các điểm mơ hồ về mặt logic, nghiệp vụ và giao diện. Hãy hỏi từng câu một và TUYỆT ĐỐI không viết code ngay cho đến khi tôi trả lời hết các câu hỏi của bạn."*
*   **Cấu trúc prompt chịu lực (Load-bearing Prompts)**:
    1.  **Role (Vai trò)**: *"Bạn là chuyên gia lập trình Frontend..."*
    2.  **Context (Ngữ cảnh)**: *"Tôi đang phát triển dự án React. Hãy tham chiếu file `@App.tsx` và tài liệu PRD tại `@docs/PRD.md`..."*
    3.  **Objective & Constraints (Mục tiêu & Ràng buộc)**: *"Hãy tích hợp thêm tính năng lọc từ đã thuộc. Lưu ý không được làm thay đổi cấu trúc của Local Storage hiện tại..."*
    4.  **Output Format (Định dạng đầu ra)**: *"Chỉ hiển thị vùng code cần thay đổi dưới dạng Diff hoặc khối code hoàn chỉnh, kèm giải thích ngắn."*

---

## 🌐 PHẦN 6: TÀI NGUYÊN THAM KHẢO TOÀN CẦU
Hãy tìm hiểu sâu hơn các phương pháp Vibe Coding chuẩn quốc tế tại các kho lưu trữ sau:
*   **[Datawhale Easy-Vibe](https://github.com/datawhalechina/easy-vibe)**: Giáo trình Vibe Coding mã nguồn mở lớn nhất thế giới để tự học nâng cao.
*   **[Matt Pocock Skills](https://github.com/mattpocock/skills)**: Thư viện các kỹ năng điều phối Agent chuyên nghiệp giúp nâng cấp quy trình lập trình.
*   **[OpenSpec](https://openspec.dev/)**: Bộ hướng dẫn thiết kế đặc tả chuẩn cho phát triển ứng dụng bằng AI.
