# Reference Manual: Educator Assistant Skill

Tài liệu này cung cấp các hướng dẫn chi tiết, biểu mẫu và quy trình kỹ thuật dành cho AI Agent khi hỗ trợ giảng viên soạn bài giảng, ra đề, thiết kế demo và xử lý các tình huống sư phạm trong khóa học **Vibe Coding 101**.

---

## 1. Định dạng Khung Bài Giảng (Lesson Plan Formatting)

Mọi đề xuất điều chỉnh hoặc thiết kế bài giảng mới phải tuân theo cấu trúc bảng chuẩn dưới đây để đảm bảo tính nhất quán:

| Buổi | Chủ đề | Loại buổi | Key Concepts | Key Activities | Assessment | Project |
|---|---|---|---|---|---|---|

### Giải nghĩa các loại buổi (Session Types):
- **INTRO**: Khởi động, phá băng, phân tích các hiểu lầm và chống sai lầm phổ biến (anti-patterns).
- **A1**: Giảng dạy lý thuyết cốt lõi (Ví dụ: vòng lặp 5 bước, workflow 4 lớp, Ask vs Agent).
- **A2**: Giảng viên Demo trực tiếp (Live Demo) trước lớp.
- **B1**: Thực hành có hướng dẫn (Guided Practice) trên máy cá nhân của học viên.
- **PROJECT**: Thực hành dự án cá nhân hoặc nâng cấp tính năng quan trọng.
- **REVIEW**: Nhận xét sản phẩm chéo, giải đáp thắc mắc và sửa lỗi.
- **FINAL**: Đánh giá cuối khóa, Q&A và hướng dẫn lộ trình tự học tiếp theo.

---

## 2. Nguyên tắc Thiết kế Câu hỏi Trắc nghiệm & Bài kiểm tra

Để đánh giá chính xác tư duy Vibe Coding của học viên (không biết lập trình), các câu hỏi trắc nghiệm và tự luận ngắn phải tập trung vào:
- **Tư duy giao tiếp với AI**: Cách mô tả yêu cầu rõ ràng, cách viết PRD ngắn.
- **Quy trình kiểm soát**: Biết khi nào dùng Ask Mode, khi nào dùng Agent Mode; biết cách review diff trước khi accept.
- **Kỹ năng khắc phục lỗi**: Cách copy lỗi console gửi AI sửa, cách rollback khi AI làm hỏng code.

> [!CAUTION]
> **ĐIỀU CẤM KỴ KHI RA ĐỀ**:
> - Tuyệt đối **không** hỏi cú pháp lập trình (ví dụ: "Thẻ nào trong HTML dùng để tạo liên kết?" hoặc "Cú pháp khai báo biến trong JS là gì?").
> - Tuyệt đối **không** yêu cầu viết code thủ công.

### Bộ khung thiết kế câu hỏi tình huống:
1. **Đặt bối cảnh**: Học viên đang phát triển một tính năng và gặp tình huống X (ví dụ: AI báo lỗi đỏ trong console, AI sửa đi sửa lại một chỗ làm hỏng giao diện).
2. **Cung cấp lựa chọn**:
   - *Lựa chọn sai phổ biến (Distractors)*: Tự sửa code thủ công (khi chưa học code), tiếp tục gõ prompt trách mắng AI mà không cung cấp thêm context, hoặc chấp nhận tất cả code lỗi mà không review.
   - *Lựa chọn đúng*: Rollback về phiên bản chạy tốt gần nhất thông qua nút **Discard Changes** trên Cursor UI, chuyển sang Ask Mode để tìm hiểu lỗi, hoặc viết lại PRD rõ ràng hơn.

---

## 3. Kịch bản Demo Trực tiếp trên Lớp (Live Demo Script)

Mỗi kịch bản demo cho giảng viên phải được biên soạn rõ ràng gồm 3 phần:
1. **Mục tiêu của phần Demo**: Học viên sẽ học được kỹ năng gì thông qua phần demo này.
2. **Kịch bản từng bước (Step-by-step Execution)**:
   - **Hành động của GV**: Thao tác mở màn hình nào, bấm nút gì trên Cursor.
   - **Prompt mẫu**: Câu lệnh tiếng Việt cụ thể mà giảng viên sẽ gõ hoặc copy gửi AI.
   - **Phản ứng dự kiến**: Mô tả những gì AI Agent hoặc Web UI sẽ tạo ra.
3. **Mẹo Sư phạm (Teaching Tips)**: Những điểm giảng viên cần nhấn mạnh cho học viên ngay tại thời điểm đó (ví dụ: chỉ ra sự thay đổi màu sắc trong Cursor diff, cách tag `@` để lấy context chính xác).

---

## 4. Hướng dẫn Xử lý Sự cố Kỹ thuật trên Lớp

Tài liệu hướng dẫn giảng viên phải tích hợp sẵn các phương án xử lý nhanh 3 lỗi kinh điển sau:

### 🚨 Sự cố 1: AI rơi vào vòng lặp sửa lỗi liên tục (Fix Loop)
- **Nguyên nhân**: AI hiểu sai lỗi hoặc bị mất ngữ cảnh, dẫn đến việc sửa lỗi này sinh ra lỗi khác.
- **Hướng xử lý**: 
  1. Yêu cầu học viên dừng prompt sửa lỗi lại.
  2. Bấm **Discard Changes** (mũi tên xoay ngược) trên Git tab của Cursor để đưa dự án về trạng thái ổn định gần nhất.
  3. Mở **Ask Mode** (thay vì Agent Mode), paste lỗi vào để AI giải thích nguyên nhân gốc rễ trước khi tiến hành sửa lại.

### 🚨 Sự cố 2: Tài khoản Cursor hết lượt sử dụng nhanh (Quota Exhaustion)
- **Nguyên nhân**: Học viên dùng tài khoản miễn phí vượt quá số lượt prompt nhanh trong ngày.
- **Hướng xử lý**:
  1. Hướng dẫn học viên chuyển đổi model sang các lựa chọn miễn phí / không giới hạn lượt chậm (ví dụ: `GPT-4o-mini`, hoặc chuyển sang Claude 3.5 Sonnet bản Slow).
  2. Sử dụng Claude Web UI bản miễn phí để sinh code, sau đó tự tay copy-paste đè vào file tương ứng trong Cursor.

### 🚨 Sự cố 3: AI tự cài đặt thư viện ngoài gây crash ứng dụng
- **Nguyên nhân**: AI tự ý cài đặt TailwindCSS, Redux hoặc các thư viện nặng mà không được kiểm soát.
- **Hướng xử lý**:
  1. Hướng dẫn học viên không bấm "Approve" bừa bãi khi AI yêu cầu chạy các lệnh terminal như `npm install xxxx`.
  2. Nếu dự án đã bị lỗi crash: Vào file `package.json`, khôi phục về trạng thái trước đó, xóa thư mục `node_modules`, và chạy lại lệnh `npm install` sạch từ terminal.
