# HƯỚNG DẪN ĐÁNH GIÁ ĐẦU VÀO & CHIẾN LƯỢC GIẢNG DẠY (PLACEMENT GUIDE) — VIBE CODING 101

Tài liệu này được thiết kế dành riêng cho Giảng viên (Instructor) và Mentor nhằm phân tích kết quả bài khảo sát đầu vào [placement_test.md](file:///Users/wanbi/Vibe-Coding-101/placement_test.md), từ đó phân loại học viên và tối ưu hóa phương pháp hỗ trợ trong suốt 3 buổi học cốt lõi và lộ trình tự học E-learning của khóa **Vibe Coding 101**.

---

## 📊 PHẦN 1: KHUNG ĐÁNH GIÁ 3 CHIỀU

Giảng viên dựa vào câu trả lời của học viên trong bài khảo sát để đánh giá theo 3 khía cạnh cốt lõi:

### 1. Trục Kỹ năng máy tính (Đánh giá qua Câu 1 và Câu 3)
*   **Mức Cơ bản (Basic)** *(Chọn A ở C1; A hoặc B ở C3)*: Học viên chỉ quen thao tác văn phòng đơn giản, dễ lúng túng khi cài đặt Cursor hoặc gỡ lỗi.
    *   *Chiến lược*: Mentor cần hỗ trợ cầm tay chỉ việc ở Buổi 1 để học viên cài đặt và chạy thành công ứng dụng React thô. Khi học viên tự học nâng cao Supabase qua e-learning, hãy hướng dẫn thật kỹ các bước lấy API Key.
*   **Mức Trung bình (Intermediate)** *(Chọn B ở C1; B hoặc C ở C3)*: Biết cài đặt phần mềm, tự tin tìm kiếm thông tin và gỡ lỗi cơ bản.
    *   *Chiến lược*: Để học viên tự thao tác theo giáo trình, chỉ hỗ trợ khi gặp lỗi logic phức tạp trên lớp hoặc lỗi RLS Supabase khi tự học.
*   **Mức Tốt (Advanced)** *(Chọn C ở C1; C ở C3)*: Thao tác máy tính nhanh, hiểu biết cơ bản về cấu trúc tệp tin, phím tắt.
    *   *Chiến lược*: Khuyến khích học viên thử nghiệm các tính năng nâng cao (như mở rộng trường dữ liệu cục bộ qua Local Storage) ngay trong các buổi học chính trên lớp.

### 2. Trục Mức độ quen thuộc với AI & Công cụ sáng tạo (Đánh giá qua Câu 2)
*   **Chưa từng dùng / Mới nghe nói** *(Chọn A)*: Cần giới thiệu kỹ năng prompt cơ bản, hướng dẫn cách "trò chuyện" tự nhiên với AI.
*   **Đã chat hỏi đáp thông thường** *(Chọn B)*: Đã hiểu khả năng viết văn bản của AI. Cần chuyển đổi tư duy từ "hỏi đáp thông tin" sang "phối hợp thiết kế và sinh code".
*   **Đã sử dụng các công cụ AI tạo ảnh, video hoặc no-code** *(Chọn C)*: Đã có nền tảng tốt. Hướng dẫn nhanh cách phối hợp các công cụ trong **AI Agent Squad** (v0, Cursor).

### 3. Trục Tư duy logic & Phân tích yêu cầu (Đánh giá qua Câu 4 và Câu 5)
*   **Mức Đơn giản (Simple)** *(Mô tả câu 4 ngắn, ý tưởng câu 5 mơ hồ hoặc quá lớn)*: Chưa quen phân rã các bước hoạt động của một ứng dụng.
    *   *Chiến lược*: Hướng dẫn chi tiết cách dùng kỹ năng `/to-prd` (mattpocock/skills) để chuyển ý tưởng thô thành PRD có cấu trúc rõ ràng trước khi code.
*   **Mức Cấu trúc (Structured)** *(Viết tuần tự có điều kiện logic rõ ràng ở câu 4)*: Tư duy hệ thống tốt.
    *   *Chiến lược*: Hướng dẫn các kỹ thuật thiết kế sơ đồ bảng database trong phần tự học e-learning nâng cao.

---

## 👥 PHẦN 2: 3 CHÂN DUNG HỌC VIÊN ĐIỂN HÌNH & CHIẾN LƯỢC TƯƠNG TÁC

### 1. Chân Dung 1: TEEN LEARNERS (Học sinh THCS & THPT)
*   **Đặc điểm**:
    *   Thao tác nhanh, thích các sản phẩm hình ảnh nghệ thuật trực quan.
    *   Tư duy lập trình chưa sâu sắc, dễ nản lòng nếu code kết nối Supabase Database bị crash.
*   **Chiến lược**:
    *   Trên lớp: Tập trung hướng dẫn các em hoàn thiện tốt phần app in-memory (lưu Local Storage) trực quan dễ hiểu.
    *   E-learning: Hướng dẫn các em trải nghiệm **Canva Code** và **Nano Banana** (Storyboard, Comic AI) để kích thích tinh thần sáng tạo trước, sau đó mới thử thách phần Supabase.

### 2. Chân Dung 2: TECH-SAVVY STUDENTS (Sinh viên CNTT và kỹ thuật)
*   **Đặc điểm**:
    *   Học rất nhanh, thích tự tìm hiểu sâu về Frontend, Backend và API.
    *   Hay bị sa đà vào viết code tay thủ công hoặc thiết kế database quá phức tạp (Scope creep).
*   **Chiến lược**:
    *   Yêu cầu tuân thủ nghiêm ngặt quy trình 4 lớp: bắt buộc viết PRD trước bằng kỹ năng `/to-prd` và duyệt Plan của Cursor Agent trước khi thực thi.
    *   Hướng dẫn học viên học tiếp các Phần 8-10 trên E-learning để tích hợp Supabase Auth và kết nối database thực tế.

### 3. Chân Dung 3: OFFICE PROFESSIONALS (Người đi làm & Quản lý)
*   **Đặc điểm**:
    *   Hiểu rõ nghiệp vụ thực tế (muốn làm landing page bán hàng, CMS quản lý khách hàng, công cụ học tập).
    *   Có thể gặp khó khăn khi làm quen với cài đặt Cursor hay các khái niệm kỹ thuật.
*   **Chiến lược**:
    *   Hỗ trợ tối đa ở các bước cài đặt và cấu hình Cursor ban đầu ở Buổi 1.
    *   Nhấn mạnh tính ứng dụng thực tế: hướng dẫn họ cách chụp ảnh màn hình website yêu thích để AI clone lại giao diện (Buổi 3), giúp họ nhanh chóng tạo ra sản phẩm phục vụ công việc.

---

## ⏱️ PHẦN 3: ĐIỀU CHỈNH NHỊP ĐỘ GIẢNG DẠY (PACING)

1.  **Lớp học đi chậm (Nhiều học viên Cơ bản)**:
    *   Dành nhiều thời gian hơn ở Buổi 1 & 2 để học viên quen với phím tắt Cursor, tag `@`, và cơ chế rollback.
    *   Duy trì yêu cầu tối thiểu là tạo được app in-memory hoạt động tốt để tốt nghiệp.
2.  **Lớp học đi nhanh (Nhiều học viên Tốt)**:
    *   Hoàn thành nhanh phần app in-memory trên lớp ở Buổi 2.
    *   Thử thách học viên tự học các bài Lab E-learning nâng cao về **Supabase Database & Auth** để nâng cấp dự án của mình thành full-stack ngay tại Buổi 3.
