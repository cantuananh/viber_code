# ĐỀ THI ÔN TẬP TƯ DUY VIBE CODING CUỐI KHÓA — VIBE CODING 101

Tài liệu này cung cấp bộ đề trắc nghiệm gồm 15 câu hỏi tình huống thực tế nhằm đánh giá tư duy Vibe Coding, kỹ năng điều phối AI và khả năng xử lý sự cố của học viên vào cuối khóa học **Vibe Coding 101**.

> [!NOTE]
> **Hướng dẫn dành cho Giảng viên**:
> - Đề thi tập trung 100% vào tư duy hệ thống và quy trình kiểm soát AI.
> - Tuyệt đối không chứa các câu hỏi kiểm tra cú pháp lập trình viết tay (như thẻ HTML, thuộc tính CSS, cú pháp JS) hay dòng lệnh phức tạp.
> - Mỗi câu hỏi đều đi kèm đáp án đúng và phần giải thích sư phạm để hỗ trợ chấm điểm và chữa bài trên lớp.

---

## 📝 ĐỀ BÀI: 15 CÂU HỎI TRẮC NGHIỆM TÌNH HUỐNG

### Nhóm 1: Bản chất Vibe Coding & Vòng lặp 5 bước (Câu 1 - 4)

#### Câu 1: Phát biểu nào sau đây mô tả đúng nhất về vai trò của con người và AI trong mô hình Vibe Coding?
- **A.** AI đóng vai trò là Kiến trúc sư quyết định toàn bộ tính năng; con người chỉ là thợ gõ code theo hướng dẫn của AI.
- **B.** Con người đóng vai trò là Kiến trúc sư và Người kiểm duyệt (đưa ý tưởng, viết đặc tả, duyệt kết quả); AI đóng vai trò là Người thực thi (viết mã nguồn, sửa lỗi cú pháp).
- **C.** AI thay thế hoàn toàn con người trong việc phát triển phần mềm; con người chỉ cần đưa ra ý tưởng ban đầu và không cần can thiệp gì thêm.
- **D.** Con người và AI cùng viết code thủ công song song trên một màn hình để tối ưu hóa thời gian.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nhắc nhở học viên về định vị cốt lõi của Vibe Coding: con người luôn làm chủ quy trình thiết kế và kiểm soát chất lượng, AI chỉ là công cụ thực thi.

#### Câu 2: Bạn đang xây dựng tính năng lọc thói quen trong ứng dụng Habit Tracker. Bạn nên chọn cách prompt nào dưới đây để tránh lỗi phình to tính năng (scope creep) và AI ảo tưởng?
- **A.** Gửi prompt yêu cầu AI viết toàn bộ hệ thống quản lý thói quen kèm biểu đồ, lịch sử và chia sẻ lên mạng xã hội ngay từ câu lệnh đầu tiên.
- **B.** Viết một prompt cực dài dài 5 trang mô tả tất cả các lỗi có thể xảy ra và yêu cầu AI tự tránh lỗi.
- **C.** Chia nhỏ tính năng: Yêu cầu AI viết chức năng lọc cơ bản (lọc thói quen "Đã hoàn thành" và "Chưa hoàn thành") trước, sau đó mới prompt thêm các bộ lọc phức tạp khác.
- **D.** Không dùng prompt, tự mở file code ra sửa thủ công dù chưa hiểu rõ cú pháp.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Củng cố nguyên tắc chia nhỏ bài toán thành các vòng lặp prompt ngắn, thay vì cố gắng prompt "một phát ăn ngay" khiến AI bị quá tải ngữ cảnh và sinh code sai.

#### Câu 3: Tại sao trong khóa học Vibe Coding 101, chúng ta thống nhất chỉ lưu trữ dữ liệu tạm thời (In-memory State / React State) thay vì cài đặt Database (Cơ sở dữ liệu) hay LocalStorage?
- **A.** Vì dữ liệu in-memory bảo mật tuyệt đối và không bao giờ bị mất đi.
- **B.** Để loại bỏ các lỗi cấu hình phức tạp (cài đặt SQL, Docker, API server, đồng bộ hóa chuỗi dữ liệu) giúp học viên tập trung cao nhất vào tư duy thiết kế logic UI và quy trình làm việc với AI.
- **C.** Vì trình duyệt web Chrome không cho phép kết nối với các cơ sở dữ liệu.
- **D.** Vì AI Agent không có khả năng viết code kết nối cơ sở dữ liệu.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Giúp học viên hiểu rõ giới hạn thiết kế của khóa học nhập môn: đơn giản hóa hạ tầng để làm chủ quy trình điều phối trước.

#### Câu 4: Trong "Vòng lặp 5 bước" của Vibe Coding, bước thứ 3 (Trải nghiệm chạy thử) có vai trò gì quan trọng nhất?
- **A.** Là lúc học viên ngồi nghỉ ngơi chờ AI viết nốt phần code còn lại.
- **B.** Là lúc học viên tự tay click bấm thử nghiệm ứng dụng trên trình duyệt để trực tiếp phát hiện các lỗi logic hoặc điểm chưa mượt mà của giao diện.
- **C.** Là bước xuất bản ứng dụng lên mạng internet cho mọi người cùng dùng.
- **D.** Là bước nộp mã nguồn cho giảng viên chấm điểm.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nhấn mạnh tầm quan trọng của việc tự mình trải nghiệm sản phẩm để làm nguồn ngữ cảnh (feedback) cho các vòng prompt tiếp theo.

---

### Nhóm 2: Làm chủ Cursor & Chế độ tương tác (Câu 5 - 8)

#### Câu 5: Bạn gặp một thông báo lỗi màu đỏ hiển thị trong Console của trình duyệt Chrome. Bạn muốn tìm hiểu nguyên nhân gốc rễ và cơ chế gây ra lỗi này mà KHÔNG muốn AI tự ý thay đổi file code nào trong dự án. Bạn nên sử dụng chế độ nào trong Cursor?
- **A.** Bật Agent Mode và yêu cầu AI sửa lỗi ngay lập tức.
- **B.** Dùng phím tắt `Cmd+K` / `Ctrl+K` để viết prompt đè trực tiếp lên code.
- **C.** Chuyển sang Ask Mode, dán thông báo lỗi vào khung chat để AI phân tích và giải thích.
- **D.** Tắt Cursor và mở Claude Web UI để hỏi.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Giúp học viên phân biệt rõ hành vi của Ask Mode (chỉ giải thích, an toàn với mã nguồn) và Agent Mode (thực thi chỉnh sửa).

#### Câu 6: Khi bạn sử dụng Cursor Agent Mode để thêm tính năng mới, AI đề xuất một lệnh trong Terminal: `npm install some-unknown-library`. Hành động nào dưới đây là đúng quy trình nhất?
- **A.** Bấm nút "Approve" (Chấp nhận) ngay lập tức để AI tự do cài đặt mà không cần đọc lệnh.
- **B.** Bấm "Reject" (Từ chối) toàn bộ vì khóa học cấm tuyệt đối cài đặt thư viện ngoài.
- **C.** Đọc kỹ tên thư viện, hỏi lại AI qua Ask Mode xem thư viện đó có thực sự cần thiết và có nguy cơ gây xung đột phiên bản không, sau đó mới quyết định Approve hoặc Reject.
- **D.** Tự gõ tay lại lệnh đó vào terminal của máy tính để chạy độc lập.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Cảnh báo học viên không phê duyệt mù quáng các lệnh terminal của AI Agent, rèn luyện kỹ năng kiểm duyệt trước khi thực thi lệnh hệ thống.

#### Câu 7: Bạn muốn Cursor Agent viết thêm một tính năng phụ cho file `HabitTracker.tsx` dựa trên các kiểu dữ liệu đã được định nghĩa sẵn trong file `types.ts`. Cách tag ngữ cảnh nào dưới đây giúp AI làm việc chính xác và tiết kiệm token nhất?
- **A.** Không tag gì cả, để AI tự quét toàn bộ thư mục máy tính của bạn.
- **B.** Gõ ký tự `@` và chọn `@types.ts` cùng `@HabitTracker.tsx` để cung cấp chính xác 2 file liên quan làm ngữ cảnh.
- **C.** Copy toàn bộ nội dung của hai file trên rồi dán thủ công vào ô chat.
- **D.** Tag toàn bộ thư mục dự án `@starter-template`.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Thực hành kỹ năng sử dụng thẻ ngữ cảnh `@Files` để hướng dẫn AI đọc đúng tệp tin, tránh ảo tưởng và tối ưu hóa chi phí token.

#### Câu 8: Điểm khác biệt lớn nhất giữa Chat Panel (`Cmd+L` / `Ctrl+L`) và Composer (`Cmd+I` / `Ctrl+I`) trong Cursor là gì?
- **A.** Chat Panel chỉ dùng để hỏi lý thuyết; Composer chỉ dùng để cài đặt thư viện.
- **B.** Chat Panel được tích hợp miễn phí; Composer bắt buộc phải trả phí mới mở được.
- **C.** Chat Panel tập trung thảo luận và chỉnh sửa trên từng file đơn lẻ; Composer có khả năng phân tích và tự động chỉnh sửa đồng loạt nhiều file trong toàn bộ dự án dưới dạng một Agent phức tạp.
- **D.** Không có sự khác biệt nào, cả hai đều hoạt động giống hệt nhau.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Giúp học viên nhận biết công cụ phù hợp với quy mô thay đổi: dùng Chat Panel cho thay đổi nhỏ, dùng Composer/Agent cho thay đổi trên diện rộng.

---

### Nhóm 3: Quy trình 4 lớp chuyên nghiệp (Câu 9 - 12)

#### Câu 9: Tại sao việc viết một tài liệu đặc tả ngắn (PRD/Spec) bằng tiếng Việt trước khi code lại giúp bạn tiết kiệm đến 80% thời gian làm việc với AI?
- **A.** Vì AI sẽ tự động đọc file PRD và tự tạo ra ứng dụng mà bạn không cần phải gõ prompt nữa.
- **B.** Vì nó giúp bạn làm rõ ý tưởng, cấu trúc chức năng và giới hạn phạm vi trong đầu trước, tránh việc AI tự ý thêm bớt lung tung làm phình to dự án và phát sinh lỗi logic.
- **C.** Để làm tài liệu nộp cho giảng viên chấm điểm cuối khóa.
- **D.** Để AI chuyển đổi PRD thành slide thuyết trình tự động.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Củng cố tư duy thiết kế hệ thống trước khi code của Lớp 1 (PRD/Spec).

#### Câu 10: Khi bắt đầu một tính năng mới cùng AI Agent, câu prompt nào dưới đây thể hiện việc áp dụng đúng "Lớp 2: Lập Kế hoạch (Plan Mode)"?
- **A.** *"Hãy viết code tính năng thống kê thói quen vào file HabitTracker.tsx ngay lập tức."*
- **B.** *"Đọc file `@PRD-Chart.md` và viết code cho tôi, nếu có lỗi tự sửa luôn nhé."*
- **C.** *"Hãy đọc file `@PRD-Chart.md` và lập kế hoạch sửa đổi chi tiết. Hãy chỉ ra các file cần sửa và logic thay đổi, TUYỆT ĐỐI không viết code ngay. Chờ tôi duyệt."*
- **D.** *"Bạn nghĩ tính năng này có hay không? Giải thích cho tôi."*
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Rèn luyện kỹ năng viết prompt "khóa chân" AI để ép AI lập kế hoạch trước khi thay đổi tệp tin.

#### Câu 11: File `CLAUDE.md` (hoặc `.cursorrules`) đặt tại thư mục gốc của dự án đóng vai trò gì trong Lớp 3 (Context - Ngữ cảnh)?
- **A.** Là nơi lưu trữ lịch sử chat của bạn với AI qua các ngày.
- **B.** Đóng vai trò là "bộ nhớ dài hạn" của dự án, chứa các lệnh build/dev và quy tắc viết code để AI đọc ở đầu mỗi phiên chat, giúp AI không quên cấu trúc dự án.
- **C.** Là file chứa toàn bộ mã nguồn của ứng dụng để dự phòng khi mất điện.
- **D.** Dùng để kết nối ứng dụng với cơ sở dữ liệu đám mây.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Nhấn mạnh tầm quan trọng của việc duy trì file cấu hình dự án để định hướng hành vi của AI Agent lâu dài.

#### Câu 12: Khi duyệt thay đổi mã nguồn trên màn hình so sánh Diff của Cursor, dòng chữ màu ĐỎ và dòng chữ màu XANH LÁ thể hiện điều gì?
- **A.** Dòng màu đỏ là code viết đúng, dòng màu xanh lá là code bị lỗi.
- **B.** Dòng màu đỏ là phần code cũ bị xóa đi; dòng màu xanh lá là phần code mới do AI đề xuất thêm vào.
- **C.** Dòng màu đỏ là code của học viên viết, dòng màu xanh lá là code của AI viết.
- **D.** Dòng màu đỏ cần bấm Accept, dòng màu xanh lá cần bấm Reject.
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Giúp học viên làm quen với giao diện so sánh mã nguồn (Diff UI) của Cursor để thực hiện kiểm duyệt an toàn.

---

### Nhóm 4: Xử lý sự cố & Cứu hộ dự án (Câu 13 - 15)

#### Câu 13: Ứng dụng của bạn bị crash (màn hình trắng xóa). Bạn yêu cầu AI sửa lỗi, nhưng sau khi AI sửa xong, trang web lại phát sinh lỗi mới. Bạn tiếp tục prompt sửa và ứng dụng càng lúc càng hỏng nặng hơn (Fix Loop). Hành động xử lý nào sau đây là chuyên nghiệp nhất?
- **A.** Tiếp tục prompt giải thích lỗi và trách mắng AI để ép nó sửa cho bằng được.
- **B.** Xóa toàn bộ thư mục dự án đi và yêu cầu AI viết lại từ đầu.
- **C.** Dừng lại ngay lập tức, sử dụng tính năng Discard Changes trên Git UI của Cursor để rollback code về trạng thái chạy tốt gần nhất, sau đó dùng Ask Mode tìm hiểu nguyên nhân gốc rễ trước khi thử lại.
- **D.** Tự mở file ra và xóa bừa bãi các đoạn code nghi ngờ gây lỗi.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Khắc sâu quy tắc ứng phó với vòng lặp lỗi (Fix Loop) bằng kỹ thuật khôi phục mã nguồn an toàn.

#### Câu 14: Để khôi phục mã nguồn (Git Rollback) trong Cursor khi AI làm hỏng code, học viên cần thao tác như thế nào trên giao diện đồ họa?
- **A.** Mở Terminal của máy tính, gõ các dòng lệnh Git phức tạp như `git reset --hard HEAD`.
- **B.** Click vào biểu tượng Source Control ở thanh công cụ bên trái Cursor, di chuột vào file bị thay đổi và click nút mũi tên xoay ngược (**Discard Changes**).
- **C.** Bấm tổ hợp phím `Ctrl + Z` liên tục 100 lần trên bàn phím.
- **D.** Gửi tin nhắn cho AI yêu cầu: *"Hãy rollback code lại cho tôi."*
- *Đáp án đúng:* **B**
- *Giải thích sư phạm:* Hướng dẫn thao tác trực quan bằng công cụ Git UI tích hợp sẵn trong Cursor, không yêu cầu gõ lệnh Terminal.

#### Câu 15: Tài khoản Cursor miễn phí của bạn đột ngột báo hết lượt sử dụng mô hình AI nhanh (Fast request quota) ngay trong giờ thực hành trên lớp. Phương án xử lý nào sau đây giúp bạn tiếp tục hoàn thành bài học tốt nhất?
- **A.** Bỏ thực hành, ngồi chờ đến ngày hôm sau để hệ thống tự động reset lượt dùng nhanh.
- **B.** Đóng phí nâng cấp tài khoản ngay lập tức bằng thẻ tín dụng cá nhân.
- **C.** Chuyển đổi model AI trong Cursor sang các dòng miễn phí/không giới hạn lượt chậm (như GPT-4o-mini hoặc Claude 3.5 Sonnet bản Slow); hoặc dùng kết hợp Claude Web UI miễn phí để lấy code rồi dán thủ công vào Cursor.
- **D.** Sử dụng một máy tính khác của bạn học bên cạnh.
- *Đáp án đúng:* **C**
- *Giải thích sư phạm:* Cung cấp phương án dự phòng thực tế khi gặp sự cố về tài nguyên AI, giúp học viên không bị gián đoạn bài học.

---

## 🏆 ĐÁP ÁN TỔNG HỢP VÀ PHÂN BỔ ĐIỂM

| Câu hỏi | Đáp án đúng | Lĩnh vực đánh giá | Mục tiêu kiểm tra |
| :---: | :---: | :--- | :--- |
| **Câu 1** | **B** | Tư duy Vibe Coding | Phân biệt vai trò Người điều phối vs AI |
| **Câu 2** | **C** | Vòng lặp 5 bước | Tránh lỗi phình to tính năng (scope creep) |
| **Câu 3** | **B** | Tư duy sản phẩm | Hiểu giới hạn dữ liệu In-Memory State |
| **Câu 4** | **B** | Vòng lặp 5 bước | Tầm quan trọng của Trải nghiệm thử |
| **Câu 5** | **C** | Thao tác Cursor | Phân biệt chế độ Ask và Agent |
| **Câu 6** | **C** | Kiểm duyệt hệ thống | Kỹ năng kiểm soát lệnh Terminal |
| **Câu 7** | **B** | Quản lý ngữ cảnh | Sử dụng thẻ ngữ cảnh Context Tag (`@`) |
| **Câu 8** | **C** | Thao tác Cursor | Phân biệt Chat Panel vs Composer |
| **Câu 9** | **B** | Lớp 1: PRD/Spec | Ý nghĩa của việc thiết kế đặc tả trước |
| **Câu 10** | **C** | Lớp 2: Plan Mode | Cách viết prompt khóa chân AI lập kế hoạch |
| **Câu 11** | **B** | Lớp 3: Context | Vai trò bộ nhớ dài hạn `CLAUDE.md` |
| **Câu 12** | **B** | Lớp 4: Review | Cách đọc màn hình so sánh Diff |
| **Câu 13** | **C** | Xử lý sự cố | Thoát khỏi vòng lặp sửa lỗi (Fix Loop) |
| **Câu 14** | **B** | Cứu hộ mã nguồn | Thao tác Discard Changes trên Git UI |
| **Câu 15** | **C** | Quản lý tài nguyên | Phương án dự phòng khi hết Quota AI |

---

## 📊 THANG ĐIỂM VÀ ĐÁNH GIÁ NĂNG LỰC TƯ DUY

Giảng viên tính điểm dựa trên số câu trả lời đúng của học viên (Mỗi câu đúng tương đương **1 điểm**, tổng điểm **15 điểm**):

* **Từ 13 - 15 điểm (Xuất sắc - Vibe Coding Master)**: Học viên nắm vững bản chất, quy trình 4 lớp và sử dụng Cursor rất chuyên nghiệp. Đủ điều kiện xếp loại tốt nghiệp **Xuất sắc** nếu sản phẩm chạy tốt.
* **Từ 10 - 12 điểm (Đạt - Competent Vibe Coder)**: Học viên hiểu quy trình, phân biệt được các chế độ hoạt động và biết cách xử lý sự cố cơ bản. Đủ điều kiện xếp loại tốt nghiệp **Đạt**.
* **Dưới 10 điểm (Chưa Đạt - Needs Improvement)**: Học viên còn mơ hồ về quy trình kiểm soát AI, dễ phạm phải các lỗi anti-pattern hoặc bấm Approve bừa bãi. Giảng viên cần hướng dẫn ôn tập lại quy trình 5 bước và cách rollback.
