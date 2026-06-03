# BẢNG TIÊU CHÍ ĐÁNH GIÁ NĂNG LỰC CUỐI KHÓA (ASSESSMENT RUBRIC) — VIBE CODING 101

Bảng tiêu chí này giúp Giảng viên (Instructor) và Mentor đánh giá năng lực thực hành và tư duy điều phối của học viên dựa trên sản phẩm dự án cuối khóa.

> [!IMPORTANT]
> **NGUYÊN TẮC ĐÁNH GIÁ CỐT LÕI**:
> *   **Đánh giá quy trình & tư duy điều phối**: Đánh giá dựa trên cách học viên lập kế hoạch, phối hợp các công cụ AI và kiểm soát chất lượng đầu ra. Tuyệt đối không chấm điểm dựa trên cú pháp lập trình viết tay.
> *   **Tập trung vào năng lực cốt lõi**: Tiêu chuẩn ĐẠT tập trung hoàn toàn vào kỹ năng Vibe Coding và sản phẩm lưu trữ tại chỗ (Local Storage) được xây dựng qua 3 buổi học CodeGym. 

---

## 📊 BẢNG TIÊU CHÍ CHI TIẾT (6 TIÊU CHÍ)

| Tiêu chí | Chưa Đạt (Needs Improvement) | Đạt (Competent / Pass) | Xuất sắc (Excellent / Mastery) |
| :--- | :--- | :--- | :--- |
| **1. Mức độ hoàn thiện & Triển khai** | Ứng dụng bị lỗi crash nặng, không chạy được hoặc thiếu hơn 50% tính năng đã mô tả trong PRD. | Ứng dụng chạy trực tuyến ổn định (v0/Lovable preview hoặc deploy), logic chạy đúng theo PRD sử dụng bộ nhớ **Local Storage** hoặc **In-memory state**. | Giao diện hiện đại (Gam màu Sleek Dark Mode hoặc HSL hài hòa), logic chạy mượt mà, lưu Local Storage bền vững, được deploy trực tuyến hoàn tất. |
| **2. Kỹ năng lặp prompt & Sửa lỗi** | Không biết gỡ lỗi; gửi lặp đi lặp lại một câu prompt mơ hồ khiến AI bị kẹt trong lỗi. | Biết cách copy thông báo lỗi console hoặc mô tả rõ vấn đề bằng tiếng Việt cho AI sửa; trải qua ít nhất **3 vòng prompt** cải tiến. | Chủ động phân tích lỗi, khoanh vùng sửa lỗi cho AI Agent một cách thông minh bằng cách nạp context, không làm phá hỏng các tính năng cũ. |
| **3. Đọc hiểu kiến trúc & Giải thích** | Không giải thích được cấu trúc của ứng dụng; không chỉ ra được nơi dữ liệu lưu trữ. | Chỉ ra được luồng chạy dữ liệu cơ bản qua bộ nhớ cục bộ (Ví dụ: "Khi click lưu, Frontend cập nhật vào React state và ghi vào Local Storage trình duyệt"). | Giải thích cặn kẽ cấu trúc mã nguồn, vị trí lưu trữ dữ liệu Local Storage và các quy tắc cấu hình dự án được lưu trong `CLAUDE.md`. |
| **4. Sử dụng Cursor IDE & Modes** | Không biết sử dụng Cursor hoặc chỉ copy paste code qua lại, không biết phím tắt cơ bản. | Sử dụng được Cursor chat panel, Composer/Agent mode, phím tắt cơ bản, phân biệt Ask/Agent mode. | Sử dụng thành thạo phím tắt, phối hợp nạp ngữ cảnh linh hoạt bằng cách sử dụng `@` context tags nạp đúng file/folder/web. |
| **5. Quy trình 4 lớp & Tài liệu** | Không có tài liệu PRD hoặc PRD viết quá mơ hồ; dự án không có file cấu hình bộ nhớ `CLAUDE.md`. | Có file **PRD ngắn gọn** (lưu tại `/docs/PRD.md`) mô tả tính năng chính; khởi tạo và duy trì file cấu hình **`CLAUDE.md`** ghi rõ lệnh dev và quy tắc code dự án. | PRD chi tiết, dùng Plan Mode lập kế hoạch và review trước khi code; file `CLAUDE.md` cập nhật đầy đủ các lệnh phát triển, quy tắc style CSS và cấu trúc dự án rõ ràng. |
| **6. Kiểm duyệt & Cứu hộ mã nguồn** | Nhấn "Accept All" mù quáng; khi dự án bị lỗi logic do AI viết bừa bãi không biết cách khôi phục lại. | Biết đọc màn hình so sánh **Diff** trong Cursor; biết bấm **Discard Changes** (rollback) trên tab Source Control của Cursor khi app bị lỗi. | Rà soát kế hoạch (Plan) kỹ trước khi Agent sinh code; chủ động reject các thay đổi không tối ưu; sử dụng Git rollback thành thạo để khôi phục mã nguồn, thoát bẫy Fix Loop. |

---

## 🏆 HƯỚNG DẪN XẾP LOẠI TỐT NGHIỆP

Mentor/Giảng viên tổng hợp kết quả của 6 tiêu chí để đánh giá xếp loại cuối khóa cho học viên:

### 🌟 Xếp loại: XUẤT SẮC (Excellent Graduate)
*   **Điều kiện**:
    *   Đạt mức **Xuất sắc** ở ít nhất **4 tiêu chí** (bắt buộc có tiêu chí *1. Mức độ hoàn thiện & Triển khai* và *6. Kiểm duyệt & Cứu hộ mã nguồn*).
    *   Tất cả các tiêu chí còn lại đều đạt từ mức **Đạt** trở lên.
    *   Học viên nộp đầy đủ Hồ sơ dự án tốt nghiệp bao gồm mã nguồn sạch, file `/docs/PRD.md`, file `CLAUDE.md` / `Cursor Rules` và lịch sử Git rõ ràng.

### ✅ Xếp loại: ĐẠT (Standard Graduate)
*   **Điều kiện**:
    *   Tất cả **6 tiêu chí** đều đạt từ mức **Đạt** trở lên (chỉ yêu cầu ứng dụng in-memory/local storage chạy trơn tru).
    *   *(Chấp nhận tối đa 1 tiêu chí ở mức "Chưa Đạt" nhưng PHẢI được bù đắp bằng ít nhất 1 tiêu chí ở mức "Xuất sắc", ứng dụng chính bắt buộc hoạt động ổn định).*

### ❌ Xếp loại: CHƯA ĐẠT (Needs Improvement)
*   **Trường hợp**:
    *   Có từ **2 tiêu chí** trở lên ở mức **Chưa Đạt**.
    *   Hoặc sản phẩm bị crash trắng trang không thể phục hồi để demo.
    *   *Hướng xử lý*: Mentor hướng dẫn học viên rollback dự án về trạng thái ổn định gần nhất, đơn giản hóa PRD và thực hiện lại quy trình 4 lớp.
```
