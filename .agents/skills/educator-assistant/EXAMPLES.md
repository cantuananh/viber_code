# Examples: Educator Assistant Skill

Dưới đây là các ví dụ thực tế chuẩn hóa giúp giảng viên nhanh chóng tham chiếu và áp dụng vào lớp học Vibe Coding 101.

---

## 1. Đề Trắc Nghiệm Mẫu: Đánh giá tư duy Vibe Coding

Đề bài gồm 5 câu trắc nghiệm nhanh dùng để kiểm tra kiến thức cuối buổi 2 hoặc đầu buổi 3.

### Câu 1: Sự khác biệt cơ bản giữa Ask Mode và Agent Mode trong Cursor là gì?
- **A.** Ask Mode dùng để sửa lỗi, Agent Mode dùng để giải thích code.
- **B.** Ask Mode chỉ trả lời bằng văn bản giải thích; Agent Mode có thể tự động chỉnh sửa file và chạy lệnh trong terminal dưới sự đồng ý của bạn.
- **C.** Ask Mode bắt buộc phải trả phí, Agent Mode được sử dụng hoàn toàn miễn phí.
- **D.** Không có sự khác biệt nào, cả hai đều tự động sửa code giống hệt nhau.
- *Đáp án đúng:* **B**. 
- *Giải thích sư phạm:* Giúp học viên định hình rõ khi nào cần hiểu bản chất (Ask) và khi nào cần thực thi nhanh (Agent).

### Câu 2: Khi Cursor Agent viết code bị lỗi và làm hỏng giao diện đang chạy tốt của ứng dụng, hành động nào dưới đây là chuyên nghiệp và an toàn nhất?
- **A.** Tự mở file code ra và mò mẫm tự sửa lại bằng tay.
- **B.** Tiếp tục viết prompt yêu cầu AI sửa tiếp nhiều lần mà không kiểm tra nguyên nhân.
- **C.** Vào tab Source Control trên Cursor, bấm nút **Discard Changes** (mũi tên xoay ngược) để khôi phục code về trạng thái chạy ổn định gần nhất, sau đó tìm hướng tiếp cận khác.
- **D.** Xóa toàn bộ dự án đi và yêu cầu AI cài đặt lại từ đầu.
- *Đáp án đúng:* **C**.
- *Giải thích sư phạm:* Nhấn mạnh kỹ năng "Git Rollback" bằng UI trực quan của Cursor để kiểm soát rủi ro mất mát mã nguồn.

### Câu 3: Thẻ ngữ cảnh (Context Tag) `@Files` trong Cursor chat có tác dụng gì?
- **A.** Dùng để gửi thư từ dự án này sang dự án khác.
- **B.** Chỉ định chính xác các file cụ thể chứa thông tin liên quan để AI đọc và tham chiếu, tránh việc AI tự đoán mò hoặc ảo tưởng (hallucination).
- **C.** Dùng để chia sẻ file code lên mạng xã hội cho bạn bè xem.
- **D.** Tự động định dạng lại font chữ trong file code.
- *Đáp án đúng:* **B**.
- *Giải thích sư phạm:* Củng cố thói quen kiểm soát ngữ cảnh - một trong 4 lớp chuyên nghiệp.

### Câu 4: Tại sao trong khóa học Vibe Coding 101, chúng ta chỉ lưu dữ liệu tạm thời (In-memory State) thay vì cài đặt cơ sở dữ liệu (Database)?
- **A.** Vì lưu dữ liệu in-memory bảo mật hơn cơ sở dữ liệu.
- **B.** Vì AI không biết cách kết nối ứng dụng với cơ sở dữ liệu.
- **C.** Để giảm thiểu tối đa các lỗi cấu hình phức tạp (cài đặt SQL, Docker, API server) giúp học viên tập trung cao nhất vào tư duy điều phối AI và thiết kế logic ứng dụng.
- **D.** Vì trình duyệt không cho phép kết nối với cơ sở dữ liệu.
- *Đáp án đúng:* **C**.
- *Giải thích sư phạm:* Nhắc nhở học viên về nguyên tắc đơn giản hóa hệ thống để học quy trình trước.

### Câu 5: Lợi ích chính của việc viết PRD (đặc tả tính năng ngắn) bằng tiếng Việt trước khi code là gì?
- **A.** Để nộp cho giảng viên chấm điểm.
- **B.** Để làm rõ ý tưởng, cấu trúc chức năng và giới hạn phạm vi của tính năng trong đầu bạn trước, từ đó prompt AI làm việc chính xác, tránh việc AI tự ý thêm bớt lung tung làm phình to dự án (scope creep).
- **C.** Để AI tự động chuyển đổi PRD thành file code chạy được ngay lập tức mà không cần prompt thêm.
- **D.** Để trang trí cho thư mục dự án đẹp mắt hơn.
- *Đáp án đúng:* **B**.
- *Giải thích sư phạm:* Rèn luyện tư duy thiết kế hệ thống trước khi bắt tay vào code cùng AI.

---

## 2. Đề Cương Slide Mẫu (Slide Outline): Buổi 3 - Lớp Context & CLAUDE.md

### Slide 1: Bố cục & Tiêu đề
- **Tiêu đề:** Bí mật về "Bộ nhớ dài hạn" của dự án: CLAUDE.md
- **Nội dung chính:**
  - AI chỉ nhớ được những gì có trong phiên chat hiện tại.
  - Khi tắt Cursor hoặc mở chat mới $\rightarrow$ AI quên sạch ngữ cảnh dự án.
  - **Giải pháp:** Sử dụng file `CLAUDE.md` đặt ở thư mục gốc làm bộ nhớ dài hạn.
- **Ghi chú của GV (Presenter Notes):** Hãy ví von Cursor giống như một người có trí nhớ ngắn hạn. File `CLAUDE.md` chính là cuốn sổ tay ghi chú các quy tắc cốt lõi mà chúng ta bắt họ phải đọc trước mỗi buổi làm việc.

### Slide 2: Cấu trúc của một file CLAUDE.md chuẩn
- **Tiêu đề:** Bên trong CLAUDE.md có những gì?
- **Nội dung chính:**
  - **Build & Dev commands**: Lệnh chạy dự án (`npm run dev`), lệnh cài đặt (`npm install`).
  - **Code Style guidelines**: Định nghĩa phong cách code (ví dụ: dùng TypeScript, React component viết theo kiểu Functional Component, sử dụng CSS thuần).
  - **State management**: Quy tắc lưu trữ in-memory state.
- **Ghi chú của GV:** Trực tiếp mở file `CLAUDE.md` thực tế của dự án để học viên thấy cấu trúc trực quan. Nhấn mạnh: file này viết bằng tiếng Việt ngắn gọn, dễ hiểu để AI đọc nhanh nhất.

---

## 3. Kịch Bản Demo: Giả lập lỗi và Rollback cùng Cursor

Kịch bản giúp giảng viên trình diễn kỹ năng xử lý khi AI làm sai trong Buổi 2 hoặc 3.

1. **Chuẩn bị bối cảnh**: Ứng dụng Habit Tracker đang hoạt động bình thường, hiển thị danh sách 3 thói quen.
2. **Hành động của GV**: Bật Cursor Agent, gửi prompt yêu cầu AI thêm tính năng sắp xếp thói quen theo thứ tự bảng chữ cái nhưng cố tình cung cấp thiếu ngữ cảnh.
   - *Prompt mẫu:* `Hãy làm tính năng sắp xếp các thói quen.`
3. **Phản ứng dự kiến**: AI Agent sẽ viết đè code, nhưng do thiếu ngữ cảnh hoặc phân tích sai cấu trúc, nó vô tình xóa mất tính năng đánh dấu hoàn thành (checkbox) hoặc làm crash ứng dụng trên trình duyệt (màn hình trắng xóa).
4. **Trình diễn Sư phạm**:
   - GV mở trình duyệt chỉ ra màn hình bị trắng xóa hoặc mất chức năng cũ.
   - GV không cuống cuồng viết thêm prompt bắt AI sửa lỗi mới phát sinh.
   - GV hướng dẫn học viên nhìn sang góc bên trái màn hình Cursor $\rightarrow$ chọn tab **Source Control** (phím tắt `Ctrl + Shift + G` hoặc biểu tượng nhánh cây).
   - GV chỉ ra file `src/components/HabitTracker.tsx` bị sửa đổi và có nút mũi tên xoay ngược (**Discard Changes**).
   - GV bấm **Discard Changes** và xác nhận **Yes**.
   - GV reload trình duyệt: Ứng dụng hoạt động bình thường trở lại như cũ.
   - **Lời khuyên sư phạm gửi đến học viên:** *"Đừng cố sửa đè lên một đống đổ nát do AI tạo ra. Hãy rollback về trạng thái chạy tốt gần nhất, sau đó viết lại prompt cụ thể hơn hoặc cung cấp thêm ngữ cảnh."*
