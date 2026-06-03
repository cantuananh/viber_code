# ĐỀ THI ÔN TẬP TƯ DUY VIBE CODING CUỐI KHÓA — VIBE CODING 101

Tài liệu này cung cấp bộ đề trắc nghiệm gồm 15 câu hỏi tình huống thực tế nhằm đánh giá tư duy Vibe Coding, kỹ năng sử dụng Cursor IDE và quy trình kiểm soát AI của học viên (12 câu hỏi cốt lõi), kèm theo 3 câu hỏi bonus tự chọn về quà tặng e-learning nâng cao.

> [!NOTE]
> **Hướng dẫn dành cho Giảng viên**:
> - Đề thi tập trung 100% vào tư duy sản phẩm, phối hợp công cụ AI và kiểm soát quy trình.
> - Tuyệt đối không chứa các câu hỏi kiểm tra cú pháp lập trình viết tay (như cú pháp Javascript, HTML, SQL query) hay dòng lệnh lập trình truyền thống phức tạp.
> - Mỗi câu hỏi đều đi kèm đáp án đúng và phần giải thích sư phạm để hỗ trợ chấm điểm và chữa bài trên lớp.

---

## 📝 ĐỀ BÀI: 15 CÂU HỎI TRẮC NGHIỆM TÌNH HUỐNG

### PHẦN 1: 12 CÂU HỎI CỐT LÕI (Outcomes khóa 3 buổi)

#### Nhóm A: Tư duy Vibe Coding & Đặc tả (Câu 1 - 4)

##### Câu 1: Sự kiện nào phản ánh rõ nét nhất xu hướng phát triển toàn cầu của Vibe Coding vào năm 2025?
- **A.** Lập trình viên truyền thống ngừng viết code tay hoàn toàn trên thế giới.
- **B.** Từ điển tiếng Anh danh tiếng **Collins Dictionary** chọn "vibe coding" làm **Từ của năm 2025** (Word of the Year 2025).
- **C.** Các máy tính thế hệ mới loại bỏ hoàn toàn bàn phím vật lý.
- **D.** AI tự tạo ra các công ty công nghệ mà không cần con người điều hành.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nhấn mạnh tính thực tế và xu hướng được thế giới công nhận của Vibe Coding thông qua từ điển Collins và báo chí truyền thông.

##### Câu 2: Trong triết lý Vibe Coding, con người đóng vai trò là "Kiến trúc sư/Kiểm duyệt viên" (Orchestrator/Reviewer), còn AI đóng vai trò là:
- **A.** Người quyết định hướng phát triển sản phẩm.
- **B.** Người viết tài liệu đặc tả PRD thay thế hoàn toàn con người.
- **C.** Người thực thi sinh mã nguồn và cài đặt thư viện (Executor).
- **D.** Khách hàng sử dụng sản phẩm cuối cùng.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Giúp học viên nắm rõ ranh giới trách nhiệm: con người chỉ đạo và kiểm duyệt, AI thực thi mã nguồn.

##### Câu 3: Trong quy trình Vibe Coding chuyên nghiệp, phương pháp nào được khuyên dùng để tự động chuyển đổi bối cảnh trò chuyện thành tài liệu đặc tả yêu cầu sản phẩm (PRD) chuẩn hóa?
- **A.** v0.dev
- **B.** Sử dụng kỹ năng `/to-prd` (hoặc lệnh `to-prd` từ bộ công cụ `mattpocock/skills`) ngay trong AI Agent
- **C.** Tự viết tay hoàn toàn file PRD từ đầu
- **D.** Git UI
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Giúp học viên nhận diện đúng vai trò của kỹ năng `/to-prd` từ bộ `mattpocock/skills` để sinh tài liệu đặc tả (PRD).

##### Câu 4: Khi tạo trang đích (Landing Page) giới thiệu sản phẩm bằng các công cụ sinh giao diện (v0, Lovable), quy trình chuyên nghiệp nào giúp AI tạo ra sản phẩm chính xác nhất?
- **A.** Mô tả ý tưởng mơ hồ, ngắn gọn trong 1 câu chat.
- **B.** Nạp trực tiếp các file tài liệu PRD được chuẩn hóa qua kỹ năng `/to-prd` (lưu trong thư mục `/docs/`) làm ngữ cảnh đầu vào.
- **C.** Tải lên một file code HTML ngẫu nhiên và yêu cầu AI tự sáng tạo thêm.
- **D.** Bỏ qua bước viết yêu cầu, tự kéo thả giao diện thủ công.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Khắc sâu quy tắc làm việc chuyên nghiệp: nạp tài liệu PRD chuẩn từ thư mục `/docs/` làm ngữ cảnh cho AI sinh giao diện.

---

#### Nhóm B: Làm chủ Cursor IDE & Ngữ cảnh (Câu 5 - 8)

##### Câu 5: Điểm khác biệt lớn nhất về vai trò hoạt động giữa Chat Panel (`Cmd+L`) và Composer (`Cmd+I`) trong Cursor là gì?
- **A.** Chat Panel dùng để viết code; Composer dùng để tìm lỗi.
- **B.** Chat Panel chủ yếu dùng để hỏi đáp, giải thích lỗi hoặc code; Composer là chế độ Agent đa file thông minh có quyền sửa đổi và tạo mới nhiều tệp tin trực tiếp.
- **C.** Chat Panel chỉ chạy được trên macOS; Composer chỉ chạy được trên Windows.
- **D.** Không có sự khác biệt, hai công cụ này hoạt động hoàn toàn giống nhau.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Giúp học viên biết chọn đúng công cụ: hỏi đáp dùng Chat, thực thi thay đổi dự án dùng Composer.

##### Câu 6: Khi chat với AI trong Cursor, việc nhập ký hiệu `@` có ý nghĩa gì?
- **A.** Đăng ký tài khoản email mới cho dự án.
- **B.** Kích hoạt menu ngữ cảnh để nạp các file, folder hoặc trang web tài liệu chính xác cho AI tham chiếu.
- **C.** Gửi tin nhắn trực tiếp đến giảng viên hỗ trợ.
- **D.** Xóa toàn bộ lịch sử chat cũ.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Khắc sâu tầm quan trọng của việc cung cấp ngữ cảnh chính xác để tránh AI bị ảo tưởng.

##### Câu 7: File `CLAUDE.md` đặt ở thư mục gốc của dự án Cursor đóng vai trò gì?
- **A.** Chứa mã nguồn giao diện HTML của trang chủ.
- **B.** Lưu lịch sử tất cả các câu chat của học viên.
- **C.** Đóng vai trò là bộ nhớ dài hạn chứa lệnh chạy dev, quy chuẩn thiết kế và sơ đồ dự án để AI đọc hiểu ngay khi bắt đầu chat.
- **D.** Dùng để kết nối trực tiếp với database Supabase.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Nắm vững ý nghĩa của CLAUDE.md để AI viết code luôn đúng chuẩn dự án.

##### Câu 8: Trước khi nhấn nút "Accept" phê duyệt code do Cursor sinh ra, thói quen nào của học viên là quan trọng nhất?
- **A.** Nhấn Accept ngay lập tức để tiết kiệm thời gian.
- **B.** Rà soát kỹ màn hình so sánh Diff (dòng đỏ bị xóa, dòng xanh thêm mới) để đảm bảo AI không xóa nhầm code cũ hoặc viết sai logic.
- **C.** Tắt Cursor đi và mở lại để code tự đồng bộ.
- **D.** Copy toàn bộ code ra file Word để lưu trữ.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Rèn luyện thói quen rà soát code kỹ lưỡng, tránh bẫy nhấn Accept mù quáng.

---

#### Nhóm C: Lưu trữ, Sửa lỗi & Cứu hộ (Câu 9 - 12)

##### Câu 9: Trong quá trình làm app in-memory (như Pomodoro hoặc LingoCard), sự khác biệt giữa lưu dữ liệu bằng React State và Local Storage là gì?
- **A.** React State lưu dữ liệu mãi mãi; Local Storage mất dữ liệu khi F5 reload.
- **B.** React State lưu tạm thời trong phiên chạy hiện tại (mất khi tải lại trang); Local Storage lưu trữ dữ liệu cục bộ ngay trên trình duyệt (vẫn giữ nguyên khi reload trang).
- **C.** Cả hai đều kết nối với database Supabase để lưu vĩnh viễn trên đám mây.
- **D.** Không có sự khác biệt nào.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Phân biệt hai loại bộ nhớ cục bộ để thiết kế tính năng lưu dữ liệu cơ bản cho app.

##### Câu 10: Ứng dụng web bạn đang chạy thử trên trình duyệt đột ngột bị crash trắng trang hoặc một nút bấm không hoạt động. Bước xử lý lỗi đầu tiên của bạn là gì?
- **A.** Xóa toàn bộ dự án và viết lại prompt từ đầu.
- **B.** Tắt máy tính đi và khởi động lại.
- **C.** Nhấp chuột phải vào trang web -> Inspect (Kiểm tra) -> Chọn tab Console ➔ Copy toàn bộ dòng báo lỗi màu đỏ nạp cho AI sửa.
- **D.** Gửi prompt yêu cầu AI tự đoán lỗi mà không cung cấp log lỗi nào.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Rèn luyện kỹ năng đọc lỗi và gỡ lỗi thực tế thông qua Inspect Console.

##### Câu 11: Hiện tượng "Bẫy sửa lỗi" (Fix Loop) xảy ra khi nào trong Vibe Coding?
- **A.** Khi máy tính của bạn bị mất kết nối Internet.
- **B.** Khi AI sửa lỗi này lại đẻ ra lỗi khác nặng hơn, học viên gửi prompt liên tục quá nhiều lần làm dự án crash nghiêm trọng.
- **C.** Khi bạn đã cấu hình thành công tên miền custom domain.
- **D.** Khi bạn sử dụng Canva Code để tạo biểu đồ.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Giúp học viên nhận diện bẫy sửa lỗi để biết khi nào cần dừng lại cứu hộ.

##### Câu 12: Khi dự án của bạn bị kẹt trong bẫy sửa lỗi (Fix Loop) của AI và app bị hỏng nặng, "phao cứu sinh" nào giúp đưa dự án về trạng thái chạy tốt gần nhất?
- **A.** Bấm nút Accept All trên tất cả các file.
- **B.** Vào tab Source Control trong Cursor, chọn file bị hỏng và bấm nút **Discard Changes** (Git Rollback).
- **C.** Chat yêu cầu AI: "Hãy xóa hết code cũ đi làm lại".
- **D.** Tải lại trình duyệt nhiều lần.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Củng cố kỹ năng Git Rollback - kỹ thuật cứu hộ cốt lõi của Vibe Coder.

---

### PHẦN 2: 3 CÂU HỎI BONUS (Quà tặng E-learning nâng cao)

##### Câu 13 (Bonus): Trong mô hình hoạt động của một ứng dụng web full-stack, cổng kết nối API đóng vai trò gì?
- **A.** Là giao diện hiển thị mà người dùng tương tác trực tiếp (Frontend).
- **B.** Là cổng kết nối dữ liệu, đóng vai trò chuyển thông tin yêu cầu từ Frontend vào cơ sở dữ liệu Backend và bưng kết quả trả lại hiển thị lên giao diện (như người phục vụ nhà hàng).
- **C.** Là nơi lưu trữ vĩnh viễn hình ảnh và tài khoản mật khẩu (Database).
- **D.** Là trình duyệt web dùng để chạy ứng dụng.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Hiểu khái niệm API - chất kết dính hệ thống phục vụ lộ trình tự học full-stack.

##### Câu 14 (Bonus): Khi cấu hình Supabase Cloud Database để kết nối với hệ thống CMS của bạn, lỗi RLS (Row Level Security) 403 Forbidden xảy ra khi nào?
- **A.** Bạn chưa cấu hình tên miền custom domain trên v0.
- **B.** Bảng dữ liệu chưa được tắt bảo mật RLS hoặc chưa được tạo Policy cho phép người dùng ẩn danh (Anon/Anon users) đọc/ghi dữ liệu từ API.
- **C.** Do biến môi trường trong file `.env` bị viết sai chính tả.
- **D.** Do Cursor IDE bị hết lượt dùng fast request.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nhận diện lỗi phân quyền Supabase RLS - lỗi phổ biến nhất khi học viên tích hợp database.

##### Câu 15 (Bonus): Hai công cụ Google Stitch và Google Studio phối hợp với nhau như thế nào trong quy trình thiết kế chuyên nghiệp?
- **A.** Cả hai đều dùng để kết nối database Supabase.
- **B.** Google Stitch là Design Agent để phác thảo wireframe giao diện; Google Studio là Developer Agent để chuyển đổi wireframe đó thành mã nguồn HTML/JS chạy được.
- **C.** Google Stitch dùng để vẽ Comic AI; Google Studio dùng để tạo storyboard Nano Banana.
- **D.** Cả hai đều dùng để cấu hình manifest PWA chạy trên điện thoại di động.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nắm vững quy trình thiết kế Stitch & Studio trong quà tặng E-learning Phần 3.

---

## 🏆 ĐÁP ÁN TỔNG HỢP VÀ PHÂN BỔ ĐIỂM

| Câu hỏi | Đáp án đúng | Lĩnh vực đánh giá | Mục tiêu kiểm tra | Loại câu hỏi |
| :---: | :---: | :--- | :--- | :--- |
| **Câu 1** | **B** | Tư duy Vibe Coding | Hiểu xu hướng toàn cầu của Vibe Coding | Cốt lõi |
| **Câu 2** | **C** | Tư duy Vibe Coding | Vai trò của AI là thực thi sinh mã nguồn | Cốt lõi |
| **Câu 3** | **B** | Quy trình & Công cụ | Biết vai trò của kỹ năng /to-prd trong viết đặc tả | Cốt lõi |
| **Câu 4** | **B** | Phối hợp công cụ | Hiểu quy trình sinh giao diện từ PRD trên v0 | Cốt lõi |
| **Câu 5** | **B** | Công cụ Cursor IDE | Phân biệt Chat Panel và Cursor Composer | Cốt lõi |
| **Câu 6** | **B** | Công cụ Cursor IDE | Hiểu ý nghĩa của tag ngữ cảnh @ | Cốt lõi |
| **Câu 7** | **C** | Công cụ Cursor IDE | Biết vai trò file ngữ cảnh dài hạn CLAUDE.md | Cốt lõi |
| **Câu 8** | **B** | Kiểm soát code | Tầm quan trọng của việc rà soát màn hình Diff | Cốt lõi |
| **Câu 9** | **B** | Lưu trữ dữ liệu | Phân biệt lưu dữ liệu React State vs Local Storage | Cốt lõi |
| **Câu 10** | **C** | Sửa lỗi hệ thống | Biết cách mở Console log đọc và dán lỗi cho AI | Cốt lõi |
| **Câu 11** | **B** | Sửa lỗi hệ thống | Hiểu khái niệm bẫy sửa lỗi Fix Loop | Cốt lõi |
| **Câu 12** | **B** | Cứu hộ mã nguồn | Kỹ năng Discard Changes rollback mã nguồn | Cốt lõi |
| **Câu 13** | **B** | Khái niệm kỹ thuật | Hiểu vai trò của cổng kết nối API | Bonus |
| **Câu 14** | **B** | Tích hợp Database | Biết cách gỡ lỗi phân quyền RLS Supabase | Bonus |
| **Câu 15** | **B** | Quy trình thiết kế | Phân biệt vai trò Google Stitch & Studio | Bonus |

---

## 📊 THANG ĐIỂM VÀ ĐÁNH GIÁ NĂNG LỰC TƯ DUY

Giảng viên tính điểm dựa trên số câu trả lời đúng của học viên (Tổng điểm **15 điểm**):

*   **Đạt yêu cầu tối thiểu (Standard)**: Đạt từ **8/12 câu hỏi cốt lõi** trở lên.
*   **Đạt xếp loại Xuất sắc (Excellence)**: Đạt từ **10/12 câu hỏi cốt lõi** trở lên, ĐỒNG THỜI trả lời đúng **tối thiểu 2/3 câu hỏi bonus** về phần tự học e-learning nâng cao.
