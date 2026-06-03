# ĐỀ THI ÔN TẬP TƯ DUY VIBE CODING CUỐI KHÓA — VIBE CODING 101

Tài liệu này cung cấp bộ đề trắc nghiệm gồm 12 câu hỏi tình huống thực tế và 3 câu hỏi tự luận ngắn nhằm đánh giá tư duy Vibe Coding, kỹ năng sử dụng Cursor IDE và quy trình kiểm soát AI của học viên bám sát chương trình **Vibe Coding 101** của CodeGym.

> [!NOTE]
> **Hướng dẫn dành cho Giảng viên**:
> - Đề thi tập trung 100% vào tư duy phát triển sản phẩm bằng AI, phối hợp công cụ và kiểm soát quy trình.
> - Tuyệt đối không chứa các câu hỏi kiểm tra cú pháp lập trình viết tay (như cú pháp Javascript, CSS, HTML) hay dòng lệnh lập trình truyền thống phức tạp.
> - Mỗi câu hỏi trắc nghiệm đều đi kèm đáp án đúng và phần giải thích sư phạm để hỗ trợ chấm điểm và chữa bài trên lớp.

---

## 📝 ĐỀ BÀI: 12 CÂU HỎI TRẮC NGHIỆM TÌNH HUỐNG

### PHẦN 1: 12 CÂU HỎI TRẮC NGHIỆM CỐT LÕI

#### Nhóm A: Tư duy Vibe Coding & Vòng lặp 5 bước (Câu 1 - 3)

##### Câu 1: Trong triết lý Vibe Coding, con người đóng vai trò là "Kiến trúc sư/Người chỉ đạo" (Orchestrator/Architect), còn AI đóng vai trò là:
- **A.** Người quyết định hoàn toàn hướng đi và tính năng của sản phẩm.
- **B.** Người viết tài liệu đặc tả PRD thay thế con người.
- **C.** Người thực thi viết code và chỉnh sửa tệp tin (Executor).
- **D.** Người dùng cuối cùng kiểm thử và đánh giá sản phẩm.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Giúp học viên hiểu rõ ranh giới trách nhiệm: con người điều khiển và kiểm duyệt, AI chỉ làm nhiệm vụ thực thi mã nguồn.

##### Câu 2: Đâu là thứ tự đúng của Vòng lặp 5 bước trong Vibe Coding khi phát triển ứng dụng ở Buổi 1?
- **A.** Ý tưởng ➔ Thực thi ➔ Kiểm thử ➔ Prompt ➔ Lặp.
- **B.** Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp & Mở rộng.
- **C.** Prompt ➔ Thực thi ➔ Ý tưởng ➔ Kiểm thử ➔ Lặp.
- **D.** Ý tưởng ➔ Kiểm thử ➔ Prompt ➔ Thực thi ➔ Lặp.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Củng cố quy trình 5 bước để phát triển sản phẩm một cách tuần tự và có kiểm soát.

##### Câu 3: Sai lầm phổ biến nào của người mới bắt đầu khiến dự án dễ bị lỗi hỏng và crash ngay ở những bước đầu tiên?
- **A.** Prompt chia nhỏ từng tính năng để AI làm từng bước một.
- **B.** Nhập prompt khổng lồ yêu cầu AI xây dựng ứng dụng hoàn hảo "một phát ăn ngay".
- **C.** Kiểm thử ứng dụng trên trình duyệt sau mỗi vòng sinh code.
- **D.** Thường xuyên rollback code khi ứng dụng chạy sai logic.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nhận diện anti-pattern phổ biến nhất khi viết prompt để rút kinh nghiệm.

---

#### Nhóm B: Làm chủ Cursor IDE & Lưu trữ dữ liệu (Câu 4 - 8)

##### Câu 4: Điểm khác biệt lớn nhất về vai trò hoạt động giữa Chat Panel (`Cmd/Ctrl + L`) và Composer (`Cmd/Ctrl + I`) trong Cursor là gì?
- **A.** Chat Panel dùng để viết code; Composer dùng để tìm lỗi.
- **B.** Chat Panel chủ yếu dùng để hỏi đáp, giải thích lỗi hoặc code; Composer là chế độ Agent đa file thông minh có quyền sửa đổi và tạo mới nhiều tệp tin trực tiếp.
- **C.** Chat Panel chỉ chạy được trên macOS; Composer chỉ chạy được trên Windows.
- **D.** Không có sự khác biệt, hai công cụ này hoạt động hoàn toàn giống nhau.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Giúp học viên biết chọn đúng công cụ: hỏi đáp dùng Chat, thực thi thay đổi dự án dùng Composer.

##### Câu 5: Khi tương tác với AI trong Cursor, phím tắt `@` (Context Tags) có tác dụng gì?
- **A.** Để tag tên giảng viên hoặc mentor vào hỗ trợ sửa code.
- **B.** Nạp các file (`@Files`), thư mục (`@Folders`) hoặc trang web (`@Web`) làm ngữ cảnh chính xác cho AI tham chiếu, tránh AI bị ảo tưởng.
- **C.** Tự động lưu dự án lên Github.
- **D.** Đăng ký tài khoản Cursor mới.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Khắc sâu tầm quan trọng của việc cung cấp ngữ cảnh chính xác để AI viết code luôn đúng bối cảnh dự án.

##### Câu 6: Sự khác biệt cốt lõi giữa hai chế độ Ask và Agent trong Cursor IDE là gì?
- **A.** Ask dùng để cài đặt thư viện; Agent dùng để cấu hình tên miền.
- **B.** Ask chỉ trả lời bằng văn bản giải thích; Agent trực tiếp lập kế hoạch và can thiệp chỉnh sửa mã nguồn của các tệp tin trong dự án.
- **C.** Ask chỉ sử dụng được với Claude; Agent chỉ sử dụng được với GPT.
- **D.** Ask hoạt động không cần Internet; Agent bắt buộc phải có Internet.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Giúp học viên phân biệt rõ 2 chế độ làm việc của Cursor để ra lệnh chính xác cho AI.

##### Câu 7: Khi ứng dụng web bị lỗi crash trắng màn hình hoặc nút bấm không hoạt động, bước xử lý lỗi đầu tiên đúng chuẩn là gì?
- **A.** Nhấp chuột phải vào trang web ➔ Inspect (Kiểm tra) ➔ tab Console ➔ Copy lỗi đỏ dán vào Cursor Chat panel để hỏi AI sửa.
- **B.** Gửi prompt chung chung: *"Hãy sửa lỗi giúp tôi"* mà không cung cấp chi tiết lỗi.
- **C.** Xóa thư mục dự án và viết lại prompt sinh code từ đầu.
- **D.** Chấp nhận (Accept) tiếp các đoạn code mới do AI sinh ra.
- *Đáp án đúng:* **A**
- *Giải thích sư phạm:* Rèn luyện kỹ năng tự debug lỗi thông qua Inspect Console của trình duyệt.

##### Câu 8: Để dữ liệu nhập vào ứng dụng (như danh sách từ vựng trong LingoCard) không bị biến mất khi người dùng bấm F5 reload trang web, ta cần lưu dữ liệu vào đâu?
- **A.** React State tạm thời.
- **B.** Bộ nhớ Local Storage của trình duyệt.
- **C.** File `.env` chứa API keys.
- **D.** Chat panel của Cursor.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Hiểu được vai trò của Local Storage trong việc lưu trữ dữ liệu bền vững phía Client.

---

#### Nhóm C: Quy trình 4 lớp & Cứu hộ mã nguồn (Câu 9 - 12)

##### Câu 9: Trong Workflow 4 lớp chuyên nghiệp được học ở Buổi 3, lớp đầu tiên (PRD/Spec) yêu cầu học viên làm gì?
- **A.** Bấm nút Discard Changes để rollback code.
- **B.** Viết một tài liệu đặc tả ngắn mô tả tính năng, giao diện và logic (lưu tại `/docs/PRD.md`) trước khi code.
- **C.** Tạo tài khoản Supabase.
- **D.** Chạy lệnh khởi chạy dự án trong terminal.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nhấn mạnh tính kỷ luật: luôn viết đặc tả (PRD) làm định hướng trước khi bắt đầu Vibe Coding.

##### Câu 10: Tệp tin `CLAUDE.md` đặt ở thư mục gốc của dự án Cursor đóng vai trò gì?
- **A.** Là trang chủ hiển thị của ứng dụng web.
- **B.** Lưu lại lịch sử chat của học viên để nộp bài.
- **C.** Làm bộ nhớ dài hạn chứa lệnh chạy dev, quy chuẩn thiết kế CSS và sơ đồ dự án để AI đọc hiểu ngay khi bắt đầu.
- **D.** Chứa các biến môi trường và mật khẩu bảo mật.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Nắm vững vai trò quản lý ngữ cảnh dài hạn bằng file cấu hình CLAUDE.md.

##### Câu 11: Trong Cursor Composer, chế độ **Plan Mode** được sử dụng nhằm mục đích gì?
- **A.** Bắt Agent lập kế hoạch triển khai chi tiết từng bước trước khi bắt đầu sửa code, giúp người học kiểm duyệt lộ trình.
- **B.** Tự động dịch mã nguồn sang tiếng Việt.
- **C.** Tự động deploy ứng dụng lên Internet.
- **D.** Vẽ sơ đồ hoạt động của database.
- *Đáp án đúng:* **A**
- *Giải thích sư phạm:* Củng cố kỹ năng lập kế hoạch trước khi code để giảm thiểu lỗi.

##### Câu 12: Khi AI sửa lỗi này đẻ ra lỗi khác liên tục quá 3 lần (Bẫy sửa lỗi - Fix Loop), hành động cứu hộ nào đúng chuẩn nhất?
- **A.** Tiếp tục prompt yêu cầu AI sửa lỗi tiếp.
- **B.** Bấm Accept All và chấp nhận lỗi.
- **C.** Vào tab Source Control, chọn file bị hỏng bấm **Discard Changes** (Rollback Git) để khôi phục trạng thái hoạt động tốt gần nhất.
- **D.** Cài đặt lại phần mềm Cursor IDE.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Rèn luyện kỹ năng cứu hộ dự án bằng rollback Git khi AI sinh code hỏng.

---

## 📝 PHẦN 2: 3 CÂU HỎI TỰ LUẬN TƯ DUY (Đánh giá năng lực sâu)

##### Câu 13 (Tự luận):
Hãy mô tả một tình huống giả định khi bạn bị rơi vào "Bẫy sửa lỗi" (Fix Loop) của AI. Bạn sẽ làm thế nào để cứu hộ mã nguồn và quay trở lại trạng thái hoạt động tốt gần nhất bằng Git?
*Gợi ý đáp án:* Học viên cần nêu rõ: Dừng prompt sửa lỗi ➔ Mở tab Source Control ➔ Di chuột vào tệp bị sửa hỏng ➔ Click chọn **Discard Changes** để rollback code về bản chạy tốt gần nhất ➔ Cập nhật lại tài liệu PRD hoặc prompt rõ ràng hơn để thử lại.

##### Câu 14 (Tự luận):
Tại sao việc bắt AI lập kế hoạch (Plan) và người học phê duyệt kế hoạch đó trước khi viết code (trong quy trình 4 lớp) lại giúp dự án chạy ổn định và ít lỗi hơn so với việc Vibe Code tự do?
*Gợi ý đáp án:* Giúp người học kiểm soát được các file AI định sửa đổi, ngăn AI sửa nhầm file không liên quan, kiểm tra trước xem logic AI đề xuất có hợp lý không, tránh AI sinh code bừa bãi gây xung đột hệ thống.

##### Câu 15 (Tự luận):
Giải thích sự khác biệt về kết quả đầu ra khi bạn sử dụng tag ngữ cảnh `@` nạp tệp cụ thể (ví dụ `@App.tsx`) so với việc chỉ prompt chung chung không nạp gì khi yêu cầu Cursor sửa code.
*Gợi ý đáp án:* Khi dùng tag `@`, AI sẽ đọc trực tiếp nội dung tệp tin đó làm ngữ cảnh chính xác, viết code khớp 100% với các biến và hàm hiện có. Khi không nạp gì, AI phải tự đoán mò, dễ sinh code ảo tưởng (hallucination), đặt sai tên biến hoặc tạo ra code không tương thích với dự án.

---

## 📊 THANG ĐIỂM VÀ ĐÁNH GIÁ NĂNG LỰC TƯ DUY

Giảng viên/Mentor chấm điểm dựa trên kết quả trắc nghiệm và câu trả lời tự luận:
*   **Xếp loại ĐẠT (Pass)**: Đạt tối thiểu **8/12 câu trắc nghiệm đúng**, có câu trả lời tự luận hợp lý thể hiện hiểu cách rollback Git.
*   **Xếp loại XUẤT SẮC (Excellence)**: Đạt tối thiểu **10/12 câu trắc nghiệm đúng**, trả lời xuất sắc cả 3 câu tự luận thể hiện tư duy kiểm soát Agent vượt trội.
