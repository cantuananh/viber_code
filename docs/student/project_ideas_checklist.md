# DANH SÁCH Ý TƯỞNG & BẢNG KIỂM SẢN PHẨM DỰ ÁN (PROJECT CHECKLIST) — VIBE CODING 101

Tài liệu này cung cấp danh sách ý tưởng dự án thực hành cá nhân và **Bảng kiểm sản phẩm đầu ra (Project Deliverables Checklist)** giúp học viên và Mentor theo dõi tiến độ tích lũy các sản phẩm trong khóa học **Vibe Coding 101** của CodeGym.

---

## 💡 1. DANH SÁCH ĐỀ BÀI DỰ ÁN THỰC HÀNH CÁ NHÂN (Xây dựng xuyên suốt 3 Buổi)

Học viên lựa chọn 01 trong các đề bài dưới đây để phát triển làm sản phẩm tốt nghiệp của mình. Dự án sẽ được xây dựng thô ở Buổi 1, nâng cấp lưu dữ liệu Local Storage bằng Cursor ở Buổi 2, và chuẩn hóa quy trình phát triển 4 lớp ở Buổi 3.

### Đề bài 1: Ứng dụng học từ vựng (LingoCard)
*   **Mô tả**: Ứng dụng lật thẻ (flashcards) giúp học từ mới hiệu quả. Cho phép người dùng thêm từ mới, lật thẻ để xem định nghĩa, và phân loại từ theo trạng thái đã thuộc/chưa thuộc.
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo giao diện hiển thị danh sách từ vựng, có form nhập từ mới (Tiếng Anh & Tiếng Việt) và hiệu ứng click để lật thẻ xem nghĩa.
    *   *Buổi 2 (Cursor & Local Storage)*: Sử dụng Cursor IDE sửa các lỗi phát sinh, bổ sung tính năng lưu từ vựng vào Local Storage để tải lại trang không bị mất từ đã thêm.
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD đặc tả tính năng lọc từ (Đã thuộc / Chưa thuộc), tạo file `CLAUDE.md` lưu trữ cấu trúc dự án và quy tắc CSS Sleek Dark Mode.

### Đề bài 2: Ứng dụng theo dõi thói quen (Habit Tracker)
*   **Mô tả**: Công cụ thiết lập và theo dõi các thói quen hàng ngày (ví dụ: uống nước, đọc sách, tập thể dục), hiển thị chuỗi ngày hoàn thành liên tục (streak).
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo giao diện danh sách các thói quen cần làm trong ngày, có các ô checkbox để tick hoàn thành và nút thêm thói quen mới.
    *   *Buổi 2 (Cursor & Local Storage)*: Dùng Cursor IDE sửa lỗi cập nhật trạng thái, tích hợp Local Storage để ghi nhận lịch sử hoàn thành thói quen qua các ngày mà không bị mất khi F5.
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD mô tả tính năng tính toán chuỗi ngày hoàn thành liên tục (streak) lớn nhất và hiển thị biểu đồ phần trăm hoàn thành, thực hiện qua Plan Mode của Cursor.

### Đề bài 3: Ứng dụng quản lý thời gian (Pomodoro)
*   **Mô tả**: Đồng hồ bấm giờ đếm ngược hỗ trợ phương pháp tập trung Pomodoro (25 phút làm việc, 5 phút nghỉ ngơi), ghi nhận số phiên tập trung đã hoàn thành.
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo đồng hồ đếm ngược 25 phút làm việc, có nút Start/Pause/Reset và nút chuyển đổi nhanh sang 5 phút nghỉ ngơi (Short Break).
    *   *Buổi 2 (Cursor & Local Storage)*: Dùng Cursor IDE sửa lỗi bất đồng bộ của Timer, thêm tính năng lưu số phiên tập trung đã hoàn thành vào Local Storage của trình duyệt.
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD đặc tả tính năng tùy chỉnh thời gian làm việc/nghỉ ngơi, sử dụng Plan Mode cấu trúc logic đếm giờ và tạo file `CLAUDE.md` quy định styling.

### Đề bài 4: Ứng dụng quản lý giáo án tập Gym (Vibe Fitness / Gym Dashboard)
*   **Mô tả**: Công cụ quản lý giáo án tập luyện thể hình (ví dụ: Shoulder Press, Lateral Raise, Triceps Pushdown). Hỗ trợ theo dõi tiến độ hoàn thành các set tập, bộ đếm nhịp thở (tempo) khi thực hiện động tác, đồng hồ đếm ngược nghỉ ngơi giữa các set và lưu nhật ký tập luyện.
*   **Tiến trình phát triển**:
    *   *Buổi 1 (MVP)*: Tạo giao diện danh sách bài tập tập gym, hiển thị chi tiết bài tập được chọn bao gồm thông số (số set, số reps) và các nút bấm ghi nhận hoàn thành từng set tập.
    *   *Buổi 2 (Cursor & Local Storage)*: Sử dụng Cursor IDE sửa lỗi trạng thái hoàn thành set tập, tích hợp Local Storage để lưu trữ tiến độ tập luyện của ngày hôm đó (F5 không mất dữ liệu).
    *   *Buổi 3 (Workflow 4 lớp)*: Viết PRD đặc tả tính năng bộ đếm nhịp thở (Tempo Guide) theo nhịp (ví dụ: Đẩy lên 2s, Giữ đỉnh 0s, Hạ chậm 3s) và đồng hồ nghỉ ngơi đếm ngược (Rest Timer) 60 giây giữa các set tập.

---

## 📋 2. BẢNG KIỂM SẢN PHẨM ĐẦU RA (DELIVERABLES CHECKLIST)

Học viên sử dụng checklist này để hoàn thiện và đóng gói sản phẩm nộp cho Mentor và Media Team sau mỗi buổi học:

### 🟩 BUỔI 1: Ý TƯỞNG & ỨNG DỤNG CÁ NHÂN ĐẦU TAY
*   [ ] **Sản phẩm 1 (Ý tưởng)**: Xác định rõ ý tưởng ứng dụng cá nhân và viết prompt mô tả tính năng chính bằng tiếng Việt.
*   [ ] **Sản phẩm 2 (Link Preview MVP)**: 01 đường link chạy thử ứng dụng thô được sinh ra từ Lovable.dev hoặc v0.dev.
*   [ ] **Quy trình áp dụng**: Đã thực hành đầy đủ vòng lặp 5 bước (Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp).

### 🟨 BUỔI 2: CURSOR IDE & LƯU TRỮ DỮ LIỆU
*   [ ] **Sản phẩm 3 (Cài đặt Cursor)**: Mentor xác nhận học viên đã cài đặt thành công Cursor IDE và mở được mã nguồn dự án trên máy.
*   [ ] **Sản phẩm 4 (Giải quyết 3 tình huống)**: Hoàn thành thực hành thêm tính năng nhỏ, sửa lỗi Chrome console và giải thích code trên Cursor Chat.
*   [ ] **Sản phẩm 5 (Tích hợp Local Storage)**: Mã nguồn và link chạy thử ứng dụng đã lưu dữ liệu thành công phía trình duyệt (F5 không mất dữ liệu).
*   [ ] **Quy trình áp dụng**: Sử dụng thành thạo phím tắt Cursor và `@` context tags để dẫn dắt AI viết code lưu trữ.

### 🟦 BUỔI 3: WORKFLOW 4 LỚP & HỒ SƠ DỰ ÁN (PROJECT PORTFOLIO)
*   [ ] **Sản phẩm 6 (Tài liệu đặc tả - PRD.md)**: 01 file `/docs/PRD.md` mô tả chi tiết yêu cầu của tính năng nâng cao bằng tiếng Việt.
*   [ ] **Sản phẩm 7 (Kế hoạch - Plan)**: Mentor xác nhận học viên có lịch sử sử dụng Plan Mode để lên kế hoạch trước khi Agent thực thi code.
*   [ ] **Sản phẩm 8 (Bộ nhớ dự án - CLAUDE.md)**: 01 file `CLAUDE.md` ở thư mục gốc chứa hướng dẫn chạy lệnh phát triển và các quy tắc styling của dự án.
*   [ ] **Sản phẩm 9 (Kiểm soát Git Rollback)**: Học viên chứng minh được kỹ năng sử dụng Git Discard Changes để khôi phục mã nguồn khi gặp sự cố, thoát bẫy Fix Loop của AI.
*   [ ] **Sản phẩm 10 (Hồ sơ tốt nghiệp)**: Đóng gói và gửi link mã nguồn Github, link chạy thử ứng dụng hoàn thiện và bộ hồ sơ thiết kế.
