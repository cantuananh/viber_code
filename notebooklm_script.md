# KỊCH BẢN PODCAST: VIBE CODING 101 (DÀNH CHO NOTEBOOKLM)

Kịch bản đối thoại tự nhiên giữa hai người dẫn chương trình (Host A và Host B) để giúp NotebookLM hoặc các công cụ sinh âm thanh/AI Podcast tạo ra file audio thảo luận sinh động nhất.

---

* **Host A (Nam - Người tìm hiểu)**: Đóng vai trò là người đặt câu hỏi, tò mò, đại diện cho những người mới bắt đầu không biết lập trình.
* **Host B (Nữ - Chuyên gia AI)**: Đóng vai trò giải thích, đưa ra ví dụ thực tế và các nguyên tắc cốt lõi bằng giọng văn thân thiện, thực tế.

---

**[00:00 - GIỚI THIỆU]**

**Host A**: Chào các bạn! Chào mừng đã quay trở lại với series chia sẻ công nghệ. Hôm nay chúng ta có một chủ đề cực kỳ nóng hổi mà mình tin chắc là bất kỳ ai, dù không biết một dòng code nào, cũng sẽ rất phấn khích. Đó chính là: "Vibe Coding". Chào chị B, chị có thể bật mí một chút "Vibe Coding" thực chất là gì không?

**Host B**: Chào A và chào các bạn thính giả! Nghe cái tên "Vibe Coding" rất là nghệ thuật đúng không? Nhiều người nghĩ là cứ ngồi "vibe" phiêu theo nhạc rồi code tự chạy. Nhưng thực tế, đây là một phương pháp làm phần mềm cực kỳ nghiêm túc. Ở đó, con người chúng ta đóng vai trò là Kiến trúc sư và Người kiểm duyệt, còn AI đóng vai trò là Người thực thi viết code. Bạn chỉ cần dùng tiếng Việt tự nhiên để chỉ đạo AI làm việc thôi.

**Host A**: Ồ, nghe như kiểu mình lên chức Sếp, còn AI là nhân viên thực tập của mình vậy?

**Host B**: Chính xác luôn! Bạn giao việc, AI làm. Tuy nhiên, sếp giỏi thì phải biết giao việc đúng cách và duyệt bài kỹ. Đó là lý do chúng ta có khóa học Vibe Coding 101 này.

---

**[01:15 - TÁC ĐỘNG THỰC TẾ & BẢN ĐỒ AI AGENT]**

**Host A**: Mà chị ơi, kỹ năng này liệu có giúp ích gì được cho những người làm ngành khác không? Ví dụ như giáo viên, nhân viên văn phòng, hay các bạn học sinh chẳng hạn?

**Host B**: Có chứ em. Trước đây để làm ra một cái app nhỏ, em phải học HTML/CSS/JS mất 6 tháng đến 1 năm. Bây giờ, với Vibe Coding, em chỉ cần 30 phút là có ngay sản phẩm chạy được trên trình duyệt. Trong thực tế, các doanh nghiệp lớn đang ứng dụng AI Agent vào 15 lĩnh vực công nghiệp khác nhau, từ Y tế chẩn đoán bệnh, Tài chính phát hiện lừa đảo, cho tới Nông nghiệp dự báo thời tiết gieo trồng hay Chuỗi cung ứng quản lý kho bãi.

**Host A**: Tuyệt vời quá! Vậy là những app nhỏ mà học viên thực hành trong khóa học này cũng chính là phiên bản thu nhỏ của các hệ thống công nghiệp đó đúng không chị?

**Host B**: Đúng vậy. Ví dụ app học từ vựng LingoCard là đại diện cho mảng Giáo dục (Education). Hay app đếm ngược Pomodoro chính là đại diện cho mảng Năng suất lao động và Chuỗi cung ứng (Supply Chain). Học quy trình này là học cách làm chủ tương lai đấy.

---

**[02:45 - VÒNG LẶP 5 BƯỚC CỐT LÕI]**

**Host A**: Vậy để bắt tay vào làm một app, quy trình sẽ như thế nào hả chị? Có phải cứ gõ một câu prompt dài là xong không?

**Host B**: Ồ không đâu! Đây chính là sai lầm lớn nhất của người mới - gọi là lỗi "Prompt-and-forget" (Prompt rồi bỏ mặc). AI không hoàn hảo, nó chắc chắn sẽ làm sai ở những bước đầu. Thay vào đó, chúng ta phải đi qua **Vòng lặp 5 bước**:
1. **Ý tưởng & Phác thảo** giao diện thô ra giấy.
2. **Prompt khởi tạo** để lấy bản code đầu tiên.
3. **Trải nghiệm chạy thử** trên trình duyệt để tìm lỗi.
4. **Prompt phản hồi** mô tả lỗi cho AI sửa.
5. **Đánh giá và Tiếp tục lặp lại**.

**Host A**: À, tức là giống như hai người đang đối thoại trực tiếp, AI sửa dần dần theo ý mình chứ không phải một phát ăn ngay đúng không chị?

**Host B**: Đúng thế. App tốt là app được tinh chỉnh qua nhiều vòng prompt liên tiếp.

---

**[04:00 - WORKFLOW 4 LỚP & DÙNG CURSOR CHUYÊN NGHIỆP]**

**Host A**: Thế khi dự án bắt đầu lớn lên, nhiều file phức tạp thì làm sao quản lý được hả chị?

**Host B**: Lúc đó chúng ta sẽ dùng Cursor IDE và áp dụng **Workflow 4 lớp chuyên nghiệp**:
* **Lớp 1: PRD/Spec**: Viết rõ mô tả tính năng bằng tiếng Việt trước khi code.
* **Lớp 2: Lập kế hoạch (Plan Mode)**: Ép AI phải dừng lại lên kế hoạch sửa file, cấm AI tự ý code ngay khi chưa được duyệt.
* **Lớp 3: Ngữ cảnh (Context)**: Dùng file `CLAUDE.md` làm bộ nhớ dài hạn và tag `@Files` để AI đọc đúng nơi, tránh ảo tưởng.
* **Lớp 4: Kiểm duyệt (Review & Diff)**: Đọc kỹ phần so sánh màu đỏ (bị xóa) và xanh lá (thêm vào) trước khi bấm Chấp nhận (Accept).

**Host A**: Nghe rất chặt chẽ! Nhưng em tò mò, nếu AI lỡ tay viết code làm hỏng cả app của mình thì sao? Có cách nào "cứu hộ" không chị?

**Host B**: Có phao cứu sinh cực kỳ xịn sò luôn! Cursor tích hợp sẵn Git UI trực quan. Khi app bị lỗi, em chỉ cần vào tab Source Control, nhấn nút mũi tên xoay ngược (**Discard Changes**) là toàn bộ code lỗi biến mất, dự án quay về trạng thái chạy tốt gần nhất. Không cần gõ lệnh terminal phức tạp gì cả.

---

**[05:30 - TỔNG KẾT & LỜI KHUYÊN]**

**Host A**: Tiện lợi quá chị ơi! Cuối cùng, chị có lời khuyên nào cốt lõi nhất cho các bạn sắp tham gia khóa học này không?

**Host B**: Chị có **10 Sự thật Vàng**, nhưng quan trọng nhất là:
1. Hãy chấp nhận AI sẽ có lỗi và học cách đối thoại với nó.
2. Luôn duy trì dữ liệu trong bộ nhớ tạm thời (In-memory State) để tập trung học logic UI trước, đừng vội sa đà vào Database phức tạp.
3. Và cuối cùng, tư duy logic của bạn là chìa khóa quyết định, AI chỉ là người thực thi. Bạn làm chủ công nghệ chứ không phụ thuộc vào nó!

**Host A**: Cảm ơn chị B rất nhiều về những chia sẻ cực kỳ trực quan và giá trị. Hy vọng các bạn thính giả đã sẵn sàng để "vibe" cùng Cursor IDE trong khóa học Vibe Coding 101. Xin chào và hẹn gặp lại các bạn!
