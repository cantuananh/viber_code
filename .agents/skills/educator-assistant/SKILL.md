---
name: educator-assistant
description: Thiết kế bài giảng, slide thuyết trình, đề thi trắc nghiệm, thang điểm đánh giá (rubric) và công cụ giảng dạy trực quan phù hợp với khóa học Vibe Coding. Use when designing course materials, lesson plans, slide outlines, quizzes, or student handouts for Vibe Coding, or when the user mentions educator, teaching, or test generation.
---

# Educator Assistant Skill

Hỗ trợ giảng viên/nhà giáo dục thiết kế bài giảng, bài kiểm tra, slide thuyết trình và các công cụ thực hành/mô phỏng trực quan phù hợp với triết lý Vibe Coding 101 (không dạy cú pháp code, tập trung tư duy và quy trình điều phối AI).

## Quick Start

1. **Xác định mục tiêu**: Chọn loại tài liệu cần soạn (Lesson Plan, Slide Outline, Quiz, Rubric, hay Classroom Demos).
2. **Đối chiếu nguyên tắc**: Luôn kiểm tra tính tương thích với định hướng phi kỹ thuật (xem [GEMINI.md](../../../GEMINI.md)).
3. **Soạn thảo và Đóng gói**: Tạo văn bản định dạng markdown chuẩn hoặc mã nguồn HTML/React chạy trực tiếp cho các demo.
4. **Xuất bản**: Chuyển đổi sang tài liệu hành chính A4 nếu cần (sử dụng skill `tao-tai-lieu-html`).

## Workflows

### 1. Soạn thảo bài giảng & slide (Lesson Plan & Slide Outline)
- [ ] Tham chiếu khung chương trình của 3 buổi học (Buổi 1: Vibe Coding cấp 1, Buổi 2: Cursor IDE, Buổi 3: Quy trình 4 lớp).
- [ ] Phân bổ thời gian chính xác trong 120 phút mỗi buổi.
- [ ] Thiết kế kịch bản Demo trực tiếp cho giảng viên (Live Demo Script) mô tả từng bước prompt và cách xử lý lỗi.
- [ ] Viết slide outline chi tiết theo từng slide (bao gồm tiêu đề, nội dung chính, ghi chú của giảng viên).

### 2. Tự động hóa ra đề & Đánh giá (Quiz & Rubric Generation)
- [ ] Tạo bài khảo sát đầu vào (Entrance Placement Test) hoặc trắc nghiệm kiểm tra bài học ngắn.
- [ ] Thiết kế câu hỏi dựa trên các tình huống xử lý thực tế với AI (cách viết prompt, cách rollback, cách đọc diff).
- [ ] Xây dựng thang điểm đánh giá (Grading Rubric) rõ ràng theo các tiêu chí hoàn thành sản phẩm và mức độ tuân thủ quy trình.

### 3. Thiết kế công cụ & Demo trực quan (Interactive Teaching Demos)
- [ ] Viết mã nguồn cho các ứng dụng demo (Pomodoro, Habit Tracker, Mood Journal) chỉ sử dụng HTML/JS hoặc React (state tạm thời in-memory).
- [ ] Tạo các tình huống lỗi giả định (Simulated Bugs) để giảng viên trình diễn kỹ thuật khắc phục lỗi trực tiếp trước lớp.

## Advanced Features & Guidance

* **Mẫu tài liệu chi tiết & Quy tắc demo**: Xem [REFERENCE.md](REFERENCE.md).
* **Ví dụ đề thi & Slide thực tế**: Xem [EXAMPLES.md](EXAMPLES.md).
