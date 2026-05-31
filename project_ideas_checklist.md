# DANH SÁCH Ý TƯỞNG & BẢNG KIỂM DỰ ÁN (PROJECT IDEAS & CHECKLIST)

Tài liệu này cung cấp **5 ý tưởng sản phẩm chuẩn hóa (Approved Templates)** có giới hạn phạm vi (scoped) rõ ràng và **Bảng kiểm thực hiện dự án (Project Checklist)** giúp học viên tự tin hoàn thành sản phẩm trong khóa học.

---

## 💡 5 Ý TƯỞNG SẢN PHẨM MẪU CHUẨN HÓA

### 1. Flashcard Học Từ Vựng (LingoCard)
* **Lĩnh vực ứng dụng thực tế (AI Agent Use Case)**: **Education** (Giáo dục / Trợ lý học tập thông minh).
* **Mô tả**: Ứng dụng giúp học viên tạo và ôn tập từ vựng thông qua các thẻ flashcard lật mặt.
* **Đặc tả tính năng (PRD)**:
  * Hiển thị danh sách từ vựng hiện tại (Từ tiếng Anh, nghĩa tiếng Việt, trạng thái: "Đã thuộc" hoặc "Chưa thuộc").
  * Nhấn vào thẻ để lật mặt xem nghĩa/từ.
  * Form thêm từ vựng mới (gồm ô nhập Từ mới và ô nhập Nghĩa).
  * Nút tích đánh dấu từ đã thuộc để lọc bớt từ trong danh sách.
* **Cơ chế lưu trữ (In-memory)**: Lưu trong danh sách mảng React State (`useState`). Khi reload trang sẽ reset về danh sách từ vựng mặc định ban đầu.

### 2. Tiện Ích Đếm Ngược Năng Suất (Pomodoro Focus)
* **Lĩnh vực ứng dụng thực tế (AI Agent Use Case)**: **Supply Chain / Personal Productivity** (Chuỗi cung ứng & Quản lý hiệu suất lao động).
* **Mô tả**: Đồng hồ đếm ngược giúp tập trung làm việc và nghỉ ngơi theo phương pháp Pomodoro.
* **Đặc tả tính năng (PRD)**:
  * Màn hình hiển thị thời gian đếm ngược (phút:giây) cỡ lớn.
  * Nút "Bắt đầu/Tạm dừng" (Start/Pause) và "Thiết lập lại" (Reset).
  * Toggle chuyển đổi giữa 2 chế độ: Làm việc (25 phút) và Nghỉ ngơi (5 phút).
  * Nhạc chuông thông báo (tiếng beep bíp) hoặc thông báo pop-up khi thời gian đếm ngược kết thúc.
* **Cơ chế lưu trữ (In-memory)**: Lưu trữ trạng thái thời gian chạy bằng các biến số nguyên (`useState`) và xử lý bằng `setInterval` trong React.

### 3. Bảng Tính Chia Tiền Nhóm (BillSplitter)
* **Lĩnh vực ứng dụng thực tế (AI Agent Use Case)**: **Finance** (Tài chính / Trợ lý quản lý chi tiêu nhóm).
* **Mô tả**: Công cụ tính toán nhanh số tiền mỗi thành viên nhóm cần đóng khi đi ăn uống chung.
* **Đặc tả tính năng (PRD)**:
  * Nhập tổng số tiền hóa đơn.
  * Nhập số lượng người tham gia chia tiền.
  * Tùy chọn nhập tỷ lệ phần trăm tiền tip (phục vụ) hoặc tiền thuế VAT (10%).
  * Nút "Tính toán" hiển thị kết quả: Số tiền mỗi người phải trả kèm số tiền lẻ làm tròn đến hàng nghìn đồng.
* **Cơ chế lưu trữ (In-memory)**: Không cần lưu mảng, chỉ tính toán tức thì dựa trên dữ liệu nhập vào ô Input.

### 4. Nhật Ký Tâm Trạng Hàng Ngày (MoodJournal)
* **Lĩnh vực ứng dụng thực tế (AI Agent Use Case)**: **Healthcare / Mental Wellbeing** (Y tế & Trợ lý theo dõi chăm sóc sức khỏe tinh thần).
* **Mô tả**: Ứng dụng giúp người dùng ghi chép nhanh tâm trạng kèm một dòng ghi chú ngắn mỗi ngày.
* **Đặc tả tính năng (PRD)**:
  * Chọn tâm trạng bằng emoji (Vui 😊, Bình thường 😐, Buồn 😢, Tức giận 😡).
  * Ô viết ghi chú ngắn (tối đa 100 ký tự) về lý do cảm thấy như vậy.
  * Nút "Ghi lại" để đưa dòng nhật ký vào danh sách hiển thị bên dưới.
  * Danh sách hiển thị lịch sử ghi chép tâm trạng theo thứ tự thời gian.
* **Cơ chế lưu trữ (In-memory)**: Lưu mảng nhật ký trong React State.

### 5. Tiện Ích Dự Báo Thời Tiết Đơn Giản (QuickWeather)
* **Lĩnh vực ứng dụng thực tế (AI Agent Use Case)**: **Agriculture / Transportation** (Nông nghiệp & Vận tải / Hỗ trợ lập kế hoạch theo dõi điều kiện thời tiết).
* **Mô tả**: Ứng dụng xem thời tiết tại các thành phố lớn sử dụng dữ liệu giả lập (mock data) để tránh tích hợp API phức tạp.
* **Đặc tả tính năng (PRD)**:
  * Danh sách thả xuống (Dropdown) chứa các thành phố lớn (Hà Nội, Đà Nẵng, TP.HCM, Tokyo, Paris).
  * Khi chọn một thành phố, hiển thị: Nhiệt độ, Độ ẩm, Trạng thái thời tiết (Nắng, Mưa, Nhiều mây) bằng hình ảnh/icon minh họa sinh động.
  * Ô tìm kiếm thành phố (nếu gõ thành phố ngoài danh sách thì hiển thị thông báo giả lập ngẫu nhiên).
* **Cơ chế lưu trữ (In-memory)**: Sử dụng một mảng tĩnh chứa thông tin thời tiết giả lập của các thành phố làm dữ liệu nguồn.

---

## 🎯 BẢNG KIỂM THỰC HIỆN DỰ ÁN (PROJECT CHECKLIST FOR STUDENTS)

Học viên sử dụng bảng kiểm này để tự theo dõi tiến độ hoàn thành sản phẩm cá nhân:

### 🟩 Bước 1: Ý tưởng & Phác thảo (Ideation)
* [ ] Chọn 1 trong 5 ý tưởng mẫu ở trên (hoặc đã được giảng viên thông qua ý tưởng ngoài).
* [ ] Phác thảo nhanh ra giấy hoặc file text: Giao diện gồm những phần nào? Có những nút bấm nào? Bấm vào nút đó thì điều gì xảy ra?

### 🟨 Bước 2: Prompting & Khởi tạo (First Build)
* [ ] Mở AI (Claude/ChatGPT/Cursor) và viết prompt đầu tiên mô tả rõ cấu trúc giao diện và tính năng cốt lõi.
* [ ] Copy code đầu tiên do AI sinh ra và mở chạy thử trên trình duyệt/IDE.
* [ ] Xác nhận giao diện chính đã hiển thị đúng và nút bấm cơ bản hoạt động được.

### 🟧 Bước 3: Sửa lỗi & Lặp prompt (Iteration)
* [ ] Chạy thử ứng dụng từ đầu đến cuối và ghi lại ít nhất 1 lỗi hoặc 1 điểm chưa vừa ý (ví dụ: căn chỉnh nút chưa cân, thiếu nút Reset...).
* [ ] Copy thông báo lỗi từ console hoặc mô tả rõ điểm chưa vừa ý gửi lại cho AI sửa.
* [ ] Cập nhật code mới và kiểm tra xem lỗi đã được khắc phục hoàn toàn chưa.

### 🟦 Bước 4: Hoàn thiện & Review (Review & Accept)
* [ ] Kiểm tra lại xem ứng dụng có bị mất tính năng cũ nào sau khi sửa lỗi không.
* [ ] Nếu mọi thứ chạy mượt mà, sẵn sàng trình bày trước lớp trong 1 phút.
* [ ] (Chỉ dành cho Buổi 3) Tạo file `CLAUDE.md` ghi nhận thông tin dự án.
