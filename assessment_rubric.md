# BẢNG TIÊU CHÍ ĐÁNH GIÁ NĂNG LỰC CUỐI KHÓA (ASSESSMENT RUBRIC) — VIBE CODING 101

Bảng tiêu chí này giúp Giảng viên (Instructor) và Mentor đánh giá năng lực thực hành và tư duy điều phối của học viên dựa trên sản phẩm dự án cuối khóa.

> [!IMPORTANT]
> **NGUYÊN TẮC ĐÁNH GIÁ CỐT LÕI**:
> *   **Đánh giá quy trình & tư duy điều phối**: Đánh giá dựa trên cách học viên lập kế hoạch, phối hợp các công cụ AI và kiểm soát chất lượng đầu ra. Tuyệt đối không chấm điểm dựa trên cú pháp lập trình viết tay.
> *   **Phân chia Cốt lõi và Mở rộng rõ ràng**: Tiêu chuẩn ĐẠT tập trung hoàn toàn vào kỹ năng Vibe Coding và sản phẩm lưu trữ cục bộ (In-memory/Local Storage) của khóa 3 buổi. Phần kết nối cơ sở dữ liệu đám mây Supabase là điểm cộng thưởng để xếp loại XUẤT SẮC.

---

## 📊 BẢNG TIÊU CHÍ CHI TIẾT (6 TIÊU CHÍ)

| Tiêu chí | Chưa Đạt (Needs Improvement) | Đạt (Competent / Pass) | Xuất sắc (Excellent / Mastery) |
| :--- | :--- | :--- | :--- |
| **1. Mức độ hoàn thiện & Triển khai** | Ứng dụng bị lỗi crash nặng, không chạy được hoặc thiếu hơn 50% tính năng đã mô tả trong PRD. | Ứng dụng chạy trực tuyến ổn định (v0/Lovable preview hoặc deploy), logic chạy đúng theo PRD sử dụng bộ nhớ **In-memory** hoặc **Local Storage**. | Triển khai online hoàn tất và **kết nối thành công cơ sở dữ liệu đám mây Supabase** để lưu trữ lâu dài vĩnh viễn; hoặc cấu hình tên miền riêng (custom domain). |
| **2. Kỹ năng lặp prompt & Sửa lỗi** | Không biết gỡ lỗi; gửi lặp đi lặp lại một câu prompt mơ hồ khiến AI bị kẹt trong lỗi. | Biết cách copy thông báo lỗi console hoặc mô tả rõ vấn đề bằng tiếng Việt cho AI sửa; trải qua ít nhất **3 vòng prompt** cải tiến. | Chủ động phân tích lỗi phân quyền Supabase (RLS) hoặc lỗi kết nối API; khoanh vùng sửa lỗi cho AI Agent một cách thông minh, không phá hỏng logic cũ. |
| **3. Đọc hiểu kiến trúc & Giải thích** | Không giải thích được cấu trúc của ứng dụng; không phân biệt được vai trò của Frontend và Backend. | Chỉ ra được luồng chạy dữ liệu cơ bản qua bộ nhớ cục bộ (Ví dụ: "Khi click lưu, Frontend cập nhật vào React state và ghi vào Local Storage trình duyệt"). | Hiểu rõ cơ chế lưu trữ database Supabase lâu dài; giải thích được luồng hoạt động của API và cơ chế đăng nhập bảo mật Auth của Supabase. |
| **4. Phối hợp công cụ (AI Agent Squad)** | Chỉ dùng duy nhất một công cụ AI cho mọi khâu; không biết cách phối hợp các công cụ chuyên biệt. | Biết sử dụng kỹ năng **`/to-prd`** và **`/to-issues`** (mattpocock/skills) để viết yêu cầu và phân rã task, **v0/Lovable** để thiết kế trang đích, và **Cursor** để viết logic và tinh chỉnh code. | Sử dụng thành thạo thêm các công cụ e-learning nâng cao: Canva Code làm MVP, Google Stitch phác thảo UI, hoặc Nano Banana tạo Storyboard truyền thông. |
| **5. Quy trình 6 lớp & Tài liệu** | Không có tài liệu PRD hoặc PRD viết quá mơ hồ; dự án không có file cấu hình bộ nhớ `CLAUDE.md`. | Có file **PRD ngắn gọn** (lưu trong thư mục `/docs/` dưới dạng file đơn hoặc chia nhỏ theo tính năng); thực hiện phân rã thành các issue bằng `/to-issues` và vẽ phác thảo giao diện qua Excalidraw MCP; khởi tạo và duy trì file cấu hình **`CLAUDE.md`** ghi rõ lệnh dev và quy tắc code dự án. | PRD phân rã tính năng chi tiết, thông minh (lưu tại thư mục `/docs/`); phân rã issue thành các lát cắt dọc (Tracer Bullets) chuyên nghiệp; file `CLAUDE.md` cập nhật đầy đủ cấu trúc API, sơ đồ database Supabase (nếu có). |
| **6. Kiểm duyệt & Cứu hộ dự án** | Nhấn "Accept All" mù quáng; khi dự án bị lỗi logic do AI viết bừa bãi không biết cách khôi phục lại. | Biết đọc màn hình so sánh **Diff** trong Cursor; biết bấm **Discard Changes** (rollback) trên tab Source Control của Cursor khi app bị lỗi. | Đánh giá được kế hoạch (Plan Mode) của AI trước khi code; chủ động từ chối (Reject) các thay đổi không tối ưu hoặc lệnh cài đặt không an toàn. |

---

## 🏆 HƯỚNG DẪN XẾP LOẠI TỐT NGHIỆP

Mentor/Giảng viên tổng hợp kết quả của 6 tiêu chí để đánh giá xếp loại cuối khóa cho học viên:

### 🌟 Xếp loại: XUẤT SẮC (Excellent Graduate)
*   **Điều kiện**:
    *   Đạt mức **Xuất sắc** ở ít nhất **4 tiêu chí** (bắt buộc có tiêu chí *1. Mức độ hoàn thiện & Triển khai* và *6. Kiểm duyệt & Cứu hộ dự án*).
    *   Tất cả các tiêu chí còn lại đều đạt từ mức **Đạt** trở lên.
    *   Sản phẩm CMS/App kết nối Supabase hoạt động ổn định hoặc được cấu hình custom domain, có tài liệu Storyboard/Stitch bổ trợ (phần quà tặng E-learning).

### ✅ Xếp loại: ĐẠT (Standard Graduate)
*   **Điều kiện**:
    *   Tất cả **6 tiêu chí** đều đạt từ mức **Đạt** trở lên (chỉ yêu cầu ứng dụng in-memory/local storage chạy trơn tru, không bắt buộc Supabase DB).
    *   *(Chấp nhận tối đa 1 tiêu chí ở mức "Chưa Đạt" nhưng PHẢI được bù đắp bằng ít nhất 1 tiêu chí ở mức "Xuất sắc", ứng dụng chính bắt buộc hoạt động ổn định).*

### ❌ Xếp loại: CHƯA ĐẠT (Needs Improvement)
*   **Trường hợp**:
    *   Có từ **2 tiêu chí** trở lên ở mức **Chưa Đạt**.
    *   Hoặc sản phẩm bị crash trắng trang không thể phục hồi để demo.
    *   *Hướng xử lý*: Mentor hướng dẫn học viên rollback dự án về trạng thái ổn định gần nhất, đơn giản hóa PRD và thực hiện lại quy trình 4 lớp.
