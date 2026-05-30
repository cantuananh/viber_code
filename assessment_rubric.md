# BẢNG TIÊU CHÍ ĐÁNH GIÁ NĂNG LỰC CUỐI KHÓA (ASSESSMENT RUBRIC) — VIBE CODING 101

Bảng tiêu chí này được thiết kế giúp Giảng viên (Instructor) đánh giá năng lực thực hành và quy trình Vibe Coding của học viên dựa trên sản phẩm cá nhân cuối khóa.

> [!IMPORTANT]
> **NGUYÊN TẮC ĐÁNH GIÁ CỐT LÕI**:
> * **Đánh giá quy trình thực tế**: Đánh giá dựa trên cách học viên giao tiếp và điều phối AI, tuyệt đối không chấm điểm dựa trên cú pháp lập trình viết tay hay kiến thức lý thuyết khoa học máy tính.
> * **Không đòi hỏi quy mô lớn**: Một ứng dụng nhỏ hoạt động đúng logic, không lỗi, được xây dựng đúng quy trình 4 lớp có giá trị cao hơn một ứng dụng lớn phức tạp nhưng bị lỗi và không thể giải thích.

---

## 📊 BẢNG TIÊU CHÍ CHI TIẾT (6 TIÊU CHÍ)

| Tiêu chí | Chưa Đạt (Needs Improvement) | Đạt (Competent / Pass) | Xuất sắc (Excellent / Mastery) |
| :--- | :--- | :--- | :--- |
| **1. Mức độ hoàn thiện sản phẩm** | Ứng dụng bị lỗi crash (hỏng hoàn toàn), nút bấm không phản hồi, hoặc thiếu hơn 50% tính năng cốt lõi đã cam kết. | Ứng dụng chạy ổn định, thực hiện đúng các tính năng cốt lõi (giao diện thô hoặc tối giản), không bị lỗi nghiêm trọng khi chạy thử. | Ứng dụng hoạt động mượt mà, giao diện hiện đại (đúng chuẩn Glassmorphism/Dark mode), xử lý tốt các tình huống phụ (Edge cases). |
| **2. Kỹ năng lặp prompt & sửa lỗi** | Không biết cách prompt khi gặp lỗi; bỏ cuộc ngay hoặc chỉ biết nhấn gửi đi gửi lại 1 câu lệnh trùng lặp khiến AI bị kẹt. | Biết cách copy thông báo lỗi từ console hoặc mô tả rõ lỗi bằng tiếng Việt để AI sửa; trải qua ít nhất **3 vòng lặp prompt** để hoàn thiện. | Chủ động chia nhỏ lỗi để prompt sửa từng phần; kiểm soát được quá trình sửa lỗi của AI một cách thông minh, không làm hỏng code cũ. |
| **3. Đọc hiểu & Giải thích ứng dụng** | Không giải thích được mình đã yêu cầu AI làm gì; không chỉ ra được các thành phần chính trên giao diện hoạt động ra sao. | Giải thích rõ ràng các yêu cầu prompt đã gửi; chỉ ra được luồng chạy cơ bản của app (Ví dụ: "Khi bấm nút này, AI sẽ thêm dữ liệu vào danh sách hiển thị"). | Giải thích cặn kẽ logic tương tác; hiểu rõ giới hạn dữ liệu in-memory state và tự tin đề xuất hướng cải tiến logic cho AI. |
| **4. Phối hợp công cụ Cursor** | Không cài đặt hoặc không biết thao tác Cursor; chỉ biết dùng duy nhất một chế độ chat thông thường (không biết dùng Ask/Agent). | Phân biệt và dùng đúng **Ask Mode** (để giải thích/hỏi lỗi) và **Agent Mode** (để thực thi viết code); biết gõ `@` để tag file ngữ cảnh. | Sử dụng phím tắt thành thạo (`Cmd+L`, `Cmd+K`, `Cmd+I`); tag ngữ cảnh chính xác tuyệt đối giúp AI thực thi nhanh, không bị ảo tưởng. |
| **5. Quy trình 4 lớp & Tài liệu** | Không viết PRD trước khi code; dự án không có file cấu hình bộ nhớ `CLAUDE.md` hoặc chỉ để trống. | Viết được một bản **PRD siêu ngắn** trước khi phát triển; khởi tạo thành công file **`CLAUDE.md`** ghi lại các lệnh dev/build và quy tắc dự án. | PRD viết rõ ràng, phân rã tính năng thông minh; duy trì và cập nhật `CLAUDE.md` đầy đủ, chính xác xuyên suốt quá trình code. |
| **6. Kiểm duyệt code & Cứu hộ** | Nhấn "Accept All" mù quáng mà không xem code; khi dự án hỏng cấu trúc không biết cách khôi phục và làm tiếp. | Biết cách đọc màn hình so sánh **Diff** (màu xanh/màu đỏ); biết dùng tính năng **Discard Changes** trên UI để rollback khi AI bị kẹt lỗi. | Đánh giá được kế hoạch của AI (Plan Mode) trước khi code; chủ động nhấn **Reject** để AI viết lại khi thấy code không tối ưu hoặc xóa nhầm code cũ. |

---

## 🏆 HƯỚNG DẪN XẾP LOẠI TỐT NGHIỆP

Giảng viên tổng hợp kết quả của 6 tiêu chí trên để xếp loại tốt nghiệp cuối khóa cho học viên:

### 🌟 Xếp loại: XUẤT SẮC (Excellent Graduate)
* **Điều kiện đạt**:
  * Đạt mức **Xuất sắc** ở ít nhất **4 tiêu chí** (trong đó bắt buộc có tiêu chí *1. Mức độ hoàn thiện sản phẩm* và *6. Kiểm duyệt code & Cứu hộ*).
  * Các tiêu chí còn lại đều đạt mức **Đạt**.
  * Sản phẩm chạy mượt mà, giao diện đẹp mắt, quy trình làm việc chuẩn chỉ.

### ✅ Xếp loại: ĐẠT (Standard Graduate)
* **Điều kiện đạt**:
  * Tất cả **6 tiêu chí** đều đạt mức **Đạt** trở lên.
  * *(Chấp nhận tối đa 1 tiêu chí ở mức "Chưa Đạt" nhưng PHẢI được bù đắp bằng ít nhất 1 tiêu chí ở mức "Xuất sắc", và ứng dụng demo bắt buộc phải chạy được ổn định).*
  * Học viên chứng minh được việc hiểu quy trình lặp prompt và biết cách rollback cơ bản khi gặp sự cố.

### ❌ Xếp loại: CHƯA ĐẠT (Needs Improvement)
* **Trường hợp**:
  * Có từ **2 tiêu chí** trở lên ở mức **Chưa Đạt**.
  * Hoặc ứng dụng cá nhân cuối khóa bị crash hoàn toàn, không thể chạy thử để đánh giá.
  * *Hướng xử lý*: Giảng viên hướng dẫn học viên sử dụng giao diện Git để rollback dự án về trạng thái ổn định gần nhất, viết lại PRD ngắn gọn hơn và thực hiện lại vòng lặp 5 bước.
