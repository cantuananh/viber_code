# TIÊU CHÍ ĐÁNH GIÁ SẢN PHẨM CUỐI KHÓA (GRADING RUBRIC) — VIBE CODING 101

Bảng tiêu chí đánh giá này giúp Giảng viên (Instructor) và Mentor chấm điểm sản phẩm thực hành dự án cuối khóa của học viên trong chương trình **Vibe Coding 101: Build Your First AI App**.

> [!IMPORTANT]
> **TRIẾT LÝ CHẤM ĐIỂM**: Đánh giá **năng lực phối hợp công cụ AI (AI Agent Squad) và tính tuân thủ quy trình** của học viên. Không chấm điểm cú pháp viết tay vì học viên không lập trình thủ công. Chia tách rõ ràng phần đánh giá Core (Khóa 3 buổi) và Bonus (E-learning 10 phần).

---

## 📊 1. BẢNG TIÊU CHÍ ĐÁNH GIÁ CỐT LÕI (CORE CRITERIA)

| Tiêu chí | Trọng số | Mô tả đánh giá |
| :--- | :---: | :--- |
| **1. Tính năng & Trải nghiệm App (App Functionality & Deployment)** | **30%** | Ứng dụng chạy trực tuyến ổn định, logic hoạt động đúng theo đặc tả PRD (chấp nhận lưu trữ In-memory hoặc Local Storage đối với khóa 3 buổi học). |
| **2. Kỹ năng Viết Đặc tả (Spec/PRD Writing with to-prd)** | **20%** | Học viên sử dụng kỹ năng `/to-prd` (mattpocock/skills) để viết tài liệu yêu cầu (PRD) mô tả rõ luồng logic, giao diện và các trường thông tin cần thiết trước khi tiến hành code. |
| **3. Phối hợp công cụ (AI Agent Squad Coordination)** | **20%** | Chứng minh được kỹ năng lựa chọn và phối hợp thông minh giữa các công cụ cốt lõi: Kỹ năng `/to-prd` để viết yêu cầu, v0/Lovable dựng giao diện Frontend, và Cursor IDE lập trình logic. |
| **4. Kiểm soát & Duyệt Code (Review Habits & Rollback)** | **15%** | Biết đọc và phân tích kế hoạch (Plan Mode) của AI trước khi code; kiểm soát màn hình Diff trong Cursor; biết sử dụng rollback Git (Discard Changes) khi app gặp lỗi. |
| **5. Quản lý Ngữ cảnh (Context Memory)** | **15%** | Dự án có tệp cấu hình bộ nhớ dài hạn `CLAUDE.md` lưu trữ cấu trúc thư mục và quy chuẩn của dự án; sử dụng tag ngữ cảnh `@` chính xác. |

---

## 🏆 2. CHI TIẾT THANG ĐIỂM ĐÁNH GIÁ (PERFORMANCE LEVELS)

### Tiêu chí 1: Tính năng & Trải nghiệm App (Trọng số 30%)
*   **Xuất sắc (9-10đ)**: Ứng dụng chạy mượt mà trực tuyến. Hoàn thành đầy đủ tính năng in-memory/local storage ĐỒNG THỜI tích hợp thành công cơ sở dữ liệu đám mây **Supabase Database** để lưu trữ lâu dài vĩnh viễn, hoặc cấu hình tên miền riêng (custom domain) chạy ổn định.
*   **Đạt (7-8đ)**: Ứng dụng chạy trực tuyến được, tính năng tương tác (thêm/đọc/xóa dữ liệu) lưu trữ cục bộ qua **Local Storage** hoặc **In-memory state** hoạt động đúng logic, không bị lỗi crash hiển thị.
*   **Chưa đạt (<7đ)**: Ứng dụng bị crash trắng màn hình hoặc không thể chạy được. Các nút bấm không hoạt động.

### Tiêu chí 2: Kỹ năng Viết Đặc tả & Phân rã Issue (Trọng số 20%)
*   **Xuất sắc (9-10đ)**: Viết PRD chi tiết qua kỹ năng `/to-prd` (lưu trữ tại thư mục `/docs/`), tự động phân rã thành các issue/lát cắt dọc rõ ràng bằng `/to-issues`, xác định rõ luồng logic nghiệp vụ, xử lý lỗi hệ thống và phác thảo sơ đồ bảng lưu trữ (in-memory hoặc Supabase database).
*   **Đạt (7-8đ)**: Có viết PRD ngắn gọn mô tả các tính năng chính (lưu trữ tại thư mục `/docs/`) và thực hiện phân rã issue cơ bản.
*   **Chưa đạt (<7đ)**: Không viết tài liệu yêu cầu hoặc không lưu trữ PRD đúng vị trí quy định (`/docs/`), không phân rã task thành các issue nhỏ, trực tiếp prompt AI tự nghĩ tính năng và tự viết code ngay từ đầu.

### Tiêu chí 3: Phối hợp công cụ (Trọng số 20%)
*   **Xuất sắc (9-10đ)**: Phối hợp nhịp nhàng AI Agent Squad. Tích hợp thêm các công cụ e-learning nâng cao: Canva Code làm MVP, Google Stitch phác thảo UI, hoặc Nano Banana làm Storyboard/Banner Ads quảng bá sản phẩm.
*   **Đạt (7-8đ)**: Phối hợp thành công kỹ năng `/to-prd`, `/to-issues`, Excalidraw MCP, v0/Lovable và Cursor để hoàn thiện app in-memory/local storage chạy ổn định.
*   **Chưa đạt (<7đ)**: Chỉ dùng duy nhất một chatbot thông thường để copy paste code, không sử dụng Cursor hay v0/Lovable.

### Tiêu chí 4: Kiểm soát & Duyệt Code (Trọng số 15%)
*   **Xuất sắc (9-10đ)**: Thể hiện thói quen rà soát xuất sắc: duyệt kế hoạch của AI (Plan Mode), rà soát từng dòng Diff đỏ/xanh lá để bắt AI sửa lại. Thành thạo kỹ năng Discard Changes khi Cursor Agent đi vào vòng lặp lỗi.
*   **Đạt (7-8đ)**: Hiểu và biết sử dụng so sánh Diff, biết nút Accept/Reject. Biết cách quay lại trạng thái code cũ bằng Git Discard Changes khi AI làm lỗi app.
*   **Chưa đạt (<7đ)**: Nhấn nút Accept All mù quáng, không biết cách rollback mã nguồn khi lỗi phát sinh dẫn đến crash dự án.

### Tiêu chí 5: Quản lý Ngữ cảnh (Trọng số 15%)
*   **Xuất sắc (9-10đ)**: Tự viết file bộ nhớ dài hạn `CLAUDE.md` chi tiết, ghi rõ thông tin cấu hình API, sơ đồ database Supabase (nếu có) và quy chuẩn code. Sử dụng tag ngữ cảnh `@` chính xác.
*   **Đạt (7-8đ)**: Có tạo file `CLAUDE.md` cơ bản chứa lệnh chạy dev, quy chuẩn thiết kế styling và cấu trúc thư mục thô của dự án.
*   **Chưa đạt (<7đ)**: Không tạo tệp quản lý ngữ cảnh, khiến AI liên tục đoán mò và ảo tưởng cấu trúc dự án ở mỗi phiên chat mới.

---

## 📋 3. PHIẾU ĐÁNH GIÁ MẪU (SCORECARD TEMPLATE)
*Giảng viên/Mentor sao chép mẫu này để chấm điểm dự án cho học viên:*

```markdown
# PHIẾU ĐÁNH GIÁ DỰ ÁN CUỐI KHÓA — VIBE CODING 101

*   **Tên Học Viên**: [Tên học viên]
*   **Tên Dự Án**: [Tên dự án, ví dụ: LingoCard / Pomodoro Focus]
*   **Phương thức lưu trữ dữ liệu**: [Local Storage / In-memory / Supabase Cloud DB]
*   **Nền tảng triển khai**: [v0.dev / Lovable.dev preview / Github Pages]
*   **Người Chấm**: [Tên mentor/giảng viên]

### Điểm số chi tiết:
1.  **Tính năng & Trải nghiệm App (30%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét về tính năng, deploy online, và tích hợp Supabase DB (nếu có)]
2.  **Kỹ năng Viết Đặc tả (20%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét về bản PRD từ kỹ năng /to-prd]
3.  **Phối hợp công cụ (20%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét về kỹ năng phối hợp AI Agent Squad (Cursor, v0, Canva Code...)]
4.  **Kiểm soát & Duyệt Code (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét về thói quen duyệt Diff và kỹ năng rollback Git]
5.  **Quản lý Ngữ cảnh (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét về tệp CLAUDE.md và sử dụng tag @]

### 🏆 Đánh giá chung:
*   **TỔNG ĐIỂM QUY ĐỔI**: [Tổng điểm, ví dụ: 8.5 / 10]
*   **Xếp Loại**: [Xuất Sắc / Đạt / Chưa Đạt]
*   **Lời khuyên cho Lộ trình tự học**: [Gợi ý học viên học tiếp các Phần 8-10 trên E-learning để kết nối Supabase Cloud DB & Auth, cấu hình tên miền riêng]
```
