# HƯỚNG DẪN ĐÁNH GIÁ ĐẦU VÀO & CHIẾN LƯỢC GIẢNG DẠY (PLACEMENT GUIDE) — VIBE CODING 101

Tài liệu này được thiết kế dành riêng cho Giảng viên (Instructor) và Bộ phận tuyển sinh, nhằm phân tích kết quả bài khảo sát [placement_test.md](file:///Users/wanbi/Vibe-Coding-101/placement_test.md) để phân loại học viên và tối ưu hóa phương pháp truyền đạt trong suốt khóa học.

---

## 📊 PHẦN 1: KHUNG ĐÁNH GIÁ 3 CHIỀU

Giảng viên dựa vào đáp án học viên chọn trong bài khảo sát để đánh giá theo 3 khía cạnh định tính sau:

### 1. Trục Kỹ năng máy tính (Đánh giá qua Câu 1 và Câu 3)
* **Mức Cơ bản (Basic)** *(Chọn A ở C1; A hoặc B ở C3)*: Học viên chỉ quen thao tác văn phòng đơn giản, dễ hoang mang khi gặp thông báo lỗi.
  * *Hành động của GV*: Cần theo sát, hỗ trợ trực tiếp từ xa (UltraView/TeamView) hoặc hướng dẫn tỉ mỉ từng bước cài đặt Cursor ở Buổi 2.
* **Mức Trung bình (Intermediate)** *(Chọn B ở C1; B hoặc C ở C3)*: Biết cài đặt phần mềm, tự tin tìm lỗi trên Google/AI.
  * *Hành động của GV*: Để học viên tự thao tác theo tài liệu, chỉ hỗ trợ khi gặp lỗi lạ.
* **Mức Tốt (Advanced)** *(Chọn C ở C1; C ở C3)*: Thao tác máy tính rất nhanh, tự tin với các phím tắt và dòng lệnh cơ bản.
  * *Hành động của GV*: Khuyến khích làm trợ giảng phụ giúp các bạn ngồi cạnh.

### 2. Trục Mức độ quen thuộc với AI (Đánh giá qua Câu 2)
* **Chưa từng dùng / Mới nghe nói** *(Chọn A)*: Cần giới thiệu khái niệm prompt và cách tương tác bằng ngôn ngữ tự nhiên.
* **Đã chat hỏi đáp thông thường** *(Chọn B)*: Đã hiểu AI có thể trả lời văn bản. Cần chuyển đổi tư duy từ "hỏi đáp thông tin" sang "ra lệnh thực thi viết code".
* **Đã dùng AI viết code/thiết kế UI** *(Chọn C)*: Đã quen thuộc với code AI. Cần uốn nắn đi vào quy trình chuyên nghiệp, tránh lạm dụng viết code tự do không kiểm soát.

### 3. Trục Tư duy logic & Diễn đạt ý tưởng (Đánh giá qua Câu 4 và Câu 5)
* **Mức Đơn giản (Simple)** *(Gạch đầu dòng ngắn gọn câu 4, ý tưởng câu 5 mơ hồ hoặc quá lớn)*: Chưa quen phân rã các bước hoạt động của hệ thống.
  * *Hành động của GV*: Hướng dẫn kỹ cách chia nhỏ tính năng, thực hiện nháp sơ đồ trước khi gõ prompt.
* **Mức Cấu trúc (Structured)** *(Viết tuần tự, có điều kiện logic ví dụ: "Nếu bấm nút Snooze thì chuông tạm tắt 5 phút..." ở câu 4)*: Tư duy hệ thống rất tốt.
  * *Hành động của GV*: Hướng dẫn học viên viết PRD nâng cao và áp dụng Plan Mode của AI để mở rộng tính năng nhanh hơn.

---

## 👥 PHẦN 2: 3 CHÂN DUNG HỌC VIÊN ĐIỂN HÌNH & CHIẾN LƯỢC TƯƠNG TÁC

Dựa trên kết quả tổng hợp của 3 trục đánh giá trên, giảng viên sẽ nhận diện lớp học thuộc các nhóm đối tượng nào dưới đây để áp dụng chiến lược giảng dạy:

### 1. Chân Dung 1: TEEN LEARNERS (Học sinh THCS & THPT)
* **Đặc điểm chân dung**:
  * Thao tác máy tính nhanh nhưng tư duy logic lập trình chưa hình thành rõ nét.
  * Thích giao diện đẹp, nhiều hiệu ứng, game hóa.
  * Dễ nản lòng và bỏ cuộc nếu AI sinh lỗi quá 3 lần liên tiếp hoặc giao diện Cursor báo đỏ.
* **Chiến lược giảng dạy của Giảng viên**:
  * **Trực quan hóa**: Sử dụng dự án **Pomodoro Focus** (Buổi 1) hoặc các giao diện nhiều màu sắc để cuốn hút các em.
  * **Học qua lỗi sai**: Hướng dẫn kỹ thuật **Git Rollback** (Discard Changes) từ rất sớm để học sinh hiểu rằng "mọi lỗi lầm đều có thể xóa đi làm lại dễ dàng".
  * **Tập trung khung mẫu**: Không để học sinh tự nghĩ ra các app quá phức tạp; ép sát vào 5 ý tưởng mẫu có sẵn để tránh bị lỗi dependency của thư viện.

### 2. Chân Dung 2: TECH-SAVVY STUDENTS (Sinh viên đại học)
* **Đặc điểm chân dung**:
  * Thao tác máy tính cực nhanh, tư duy logic tốt, thích tìm tòi thử nghiệm cái mới.
  * Thích tự động hóa, dễ bị thu hút bởi các thư viện lập trình phức tạp.
  * **Anti-pattern phổ biến**: Hay tự ý cài đặt thêm database, localstorage, TailwindCSS... vượt quá đề cương khóa học (Scope creep), dẫn đến crash code.
* **Chiến lược giảng dạy của Giảng viên**:
  * **Kỷ luật quy trình**: Nhấn mạnh tuyệt đối nguyên tắc **In-Memory State** (dữ liệu tạm thời). Giải thích vì sao giới hạn phạm vi lại giúp phát triển tư duy Vibe Coding nhanh hơn.
  * **Đẩy mạnh Workflow 4 lớp**: Thử thách các em bằng cách bắt buộc phải có PRD và duyệt Implementation Plan của AI trước khi code.
  * **Tận dụng Agent Mode**: Hướng dẫn các em cách Cursor Agent tự động phân tích và tạo folder cấu trúc dự án.

### 3. Chân Dung 3: OFFICE PROFESSIONALS (Người đi làm & Quản lý)
* **Đặc điểm chân dung**:
  * Diễn đạt ý tưởng thực tế cực tốt, hiểu rõ nghiệp vụ (ví dụ: muốn làm bảng chia tiền đi ăn trưa, công cụ học từ vựng tiếng Anh chuyên ngành).
  * Thao tác máy tính ở mức cơ bản; có thể gặp khó khăn lớn khi cài đặt Cursor IDE, Node.js hoặc chạy Terminal ban đầu.
* **Chiến lược giảng dạy của Giảng viên**:
  * **Hỗ trợ cài đặt tối đa**: Giảng viên dành riêng 15-20 phút đầu Buổi 2 để đảm bảo tất cả học viên cài đặt thành công Cursor và chạy thử dự án Vite mẫu.
  * **Khơi dậy tư duy PRD**: Nhóm này viết PRD rất tốt. Hãy hướng dẫn họ cách viết PRD ngắn gọn để AI hiểu đúng nghiệp vụ công việc thực tế của họ.
  * **Tập trung tính thực dụng**: Hướng dẫn họ tự build các công cụ nhỏ giải quyết đúng nỗi đau trong công việc hàng ngày của họ.

---

## ⏱️ PHẦN 3: ĐIỀU CHỈNH NHỊP ĐỘ GIẢNG DẠY (PACING ADJUSTMENT)

Giảng viên theo dõi phản ứng của lớp học để điều chỉnh nhịp độ:

1. **Lớp học đi chậm (Nhiều học viên Cơ bản)**:
   - GV dành nhiều thời gian hơn cho việc giải thích quy trình 5 bước và sửa lỗi trực tiếp trên màn hình Zoom/Meet.
   - Giảm bớt số lượng tính năng yêu cầu trong phần thực hành của học viên.
2. **Lớp học đi nhanh (Nhiều học viên Tốt)**:
   - GV đi nhanh phần lý thuyết Vibe Coding, đi sâu hơn vào cách phân rã PRD và cách viết file cấu hình `CLAUDE.md`.
   - Khuyến khích học viên mở rộng thêm các tính năng nâng cao (ví dụ: phân nhóm thói quen, thêm biểu đồ thống kê thói quen nâng cao) của Habit Tracker.
