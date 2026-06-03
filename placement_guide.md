# HƯỚNG DẪN ĐÁNH GIÁ ĐẦU VÀO & CHIẾN LƯỢC GIẢNG DẠY (PLACEMENT GUIDE) — VIBE CODING 101

Tài liệu này thiết kế dành riêng cho Giảng viên (Instructor) và Mentor nhằm phân tích kết quả bài khảo sát đầu vào [placement_test.md](file:///Users/wanbi/Vibe-Coding-101/placement_test.md), qua đó phân loại học viên và tối ưu hóa phương pháp hỗ trợ trong suốt 3 buổi học của khóa **Vibe Coding 101** tại CodeGym.

---

## 📊 PHẦN 1: KHUNG ĐÁNH GIÁ 3 CHIỀU

Giảng viên và Mentor chấm điểm và đánh giá học viên theo 3 chiều năng lực:

### 1. Kỹ năng máy tính cơ bản (Đánh giá qua Câu 1 và Câu 3)
*   **Mức Cơ bản (Basic)** *(Chọn A ở Câu 1; A hoặc B ở Câu 3)*: Học viên chỉ biết thao tác văn phòng đơn giản, dễ lúng túng khi cài đặt Cursor IDE, giải nén tệp tin hoặc mở Inspect Chrome Console.
    *   *Chiến lược hỗ trợ*: Mentor cần hỗ trợ cầm tay chỉ việc ở Buổi 1 khi học viên làm quen với Lovable/v0. Hướng dẫn chi tiết cách cài đặt Cursor IDE ở cuối Buổi 1 để chuẩn bị cho Buổi 2.
*   **Mức Trung bình (Intermediate)** *(Chọn B ở Câu 1; B hoặc C ở Câu 3)*: Tự cài đặt được phần mềm, biết dùng phím tắt cơ bản và tự tìm kiếm giải pháp khi gặp lỗi phần mềm.
    *   *Chiến lược hỗ trợ*: Để học viên tự thực hành theo hướng dẫn trong cẩm nang, chỉ hỗ trợ khi gặp lỗi logic code phức tạp.
*   **Mức Tốt (Advanced)** *(Chọn C ở Câu 1; C ở Câu 3)*: Sử dụng máy tính thành thạo, hiểu cấu trúc file và cách chẩn đoán lỗi phần mềm.
    *   *Chiến lược hỗ trợ*: Khuyến khích học viên thử nghiệm các tính năng nâng cao (như bổ sung bộ lọc danh sách dữ liệu phức tạp) trong bài thực hành.

### 2. Mức độ quen thuộc với các công cụ AI (Đánh giá qua Câu 2)
*   **Chưa từng sử dụng hoặc mới nghe nói** *(Chọn A)*: Cần hướng dẫn cách "trò chuyện" tự nhiên với AI và cách đặt câu hỏi rõ ràng.
*   **Đã dùng AI hỏi đáp thông thường** *(Chọn B)*: Đã quen chat với ChatGPT/Claude. Cần chuyển đổi tư duy từ "hỏi đáp thông tin" sang "điều phối AI sinh code".
*   **Đã từng dùng AI viết code hoặc thiết kế** *(Chọn C)*: Đã có nền tảng tốt. Mentor hướng dẫn nhanh cách tối ưu ngữ cảnh bằng phím tắt và tag `@` trong Cursor IDE.

### 3. Tư duy logic & Khả năng diễn đạt (Đánh giá qua Câu 4 và Câu 5)
*   **Mức Đơn giản (Simple)** *(Mô tả câu 4 ngắn, ý tưởng câu 5 chưa rõ ràng)*: Chưa quen phân rã các bước hoạt động của một ứng dụng.
    *   *Chiến lược hỗ trợ*: Ở Buổi 3, Mentor cần hướng dẫn kỹ cách viết PRD ngắn gọn làm ngữ cảnh đầu vào cho AI để tránh lỗi AI code sai.
*   **Mức Cấu trúc (Structured)** *(Viết tuần tự có điều kiện logic rõ ràng ở Câu 4)*: Tư duy hệ thống tốt.
    *   *Chiến lược hỗ trợ*: Khuyến khích các em áp dụng triệt để Plan Mode để duyệt lộ trình sửa code đa file trước khi bấm Accept.

---

## 👥 PHẦN 2: 3 CHÂN DUNG HỌC VIÊN ĐIỂN HÌNH & CHIẾN LƯỢC TƯƠNG TÁC

### 1. Chân dung 1: TEEN LEARNERS (Học sinh THCS & THPT)
*   **Đặc điểm**: Thao tác nhanh nhạy, thích tạo ra các ứng dụng cá nhân vui nhộn, sáng tạo nhưng dễ nản lòng nếu gặp lỗi crash nặng liên tục.
*   **Chiến lược**:
    *   Hướng dẫn các em chọn các ý tưởng gần gũi (như flashcard học từ vựng, đồng hồ tập trung).
    *   Ở Buổi 2, giám sát kỹ bước copy lỗi đỏ từ console trình duyệt vào chat panel Cursor để sửa lỗi nhanh, giúp các em không bị mất động lực.

### 2. Chân dung 2: TECH-SAVVY STUDENTS (Sinh viên CNTT và kỹ thuật)
*   **Đặc điểm**: Học rất nhanh, có xu hướng muốn tự viết code tay hoặc yêu cầu AI làm các tính năng cực kỳ phức tạp (scope creep).
*   **Chiến lược**:
    *   Yêu cầu các em tuân thủ chặt chẽ Workflow 4 lớp ở Buổi 3: bắt buộc viết tài liệu `/docs/PRD.md`, dùng Plan Mode lập kế hoạch trước khi code và kiểm tra kỹ giao diện Diff trước khi Accept.
    *   Khuyến khích các em tự viết file `CLAUDE.md` chi tiết để AI tuân thủ nghiêm ngặt quy tắc code sạch.

### 3. Chân dung 3: OFFICE PROFESSIONALS (Người đi làm & Quản lý)
*   **Đặc điểm**: Hiểu rõ nghiệp vụ thực tế (muốn làm app quản lý chi tiêu, theo dõi công việc hàng ngày), nhưng thao tác cài đặt phần mềm hoặc chẩn đoán lỗi console có thể gặp khó khăn.
*   **Chiến lược**:
    *   Mentor hỗ trợ tối đa khâu cài đặt Cursor IDE và mở thư mục dự án ở cuối Buổi 1 và đầu Buổi 2.
    *   Tập trung hướng dẫn kỹ năng giải thích code của Cursor IDE (`Cmd/Ctrl + L` hỏi đáp) để giúp họ hiểu rõ mã nguồn ứng dụng của mình.

---

## ⏱️ PHẦN 3: ĐIỀU CHỈNH NHỊP ĐỘ GIẢNG DẠY (PACING)

1.  **Lớp học đi chậm (Nhiều học viên Cơ bản)**:
    *   Dành nhiều thời gian hơn ở Buổi 1 để học viên nắm vững vòng lặp 5 bước.
    *   Ở Buổi 2, hướng dẫn tỉ mỉ cách dùng Composer và lưu Local Storage.
    *   Yêu cầu đầu ra tốt nghiệp ở Buổi 3 chỉ cần app chạy ổn định, có PRD ngắn gọn.
2.  **Lớp học đi nhanh (Nhiều học viên Tốt)**:
    *   Hoàn thành sớm các bài thực hành cơ bản của Cursor IDE ở Buổi 2.
    *   Ở Buổi 3, yêu cầu học viên thiết lập file `CLAUDE.md` / `Cursor Rules` chi tiết và chứng minh kỹ năng Git rollback thuần thục khi cứu hộ code.
