# TIÊU CHÍ ĐÁNH GIÁ SẢN PHẨM CUỐI KHÓA (GRADING RUBRIC) — VIBE CODING 101

Bảng tiêu chí đánh giá này giúp Giảng viên (Instructor) chấm điểm sản phẩm thực hành và quy trình thực hiện của học viên khi kết thúc khóa học **Vibe Coding 101**.

> [!IMPORTANT]
> **TRIẾT LÝ CHẤM ĐIỂM**: Đánh giá **năng lực điều phối AI và tính tuân thủ quy trình** của học viên, không chấm điểm cú pháp code (syntax) vì học viên không viết code thủ công.

---

## 📊 1. BẢNG TIÊU CHÍ ĐÁNH GIÁ CỐT LÕI (CORE CRITERIA)

| Tiêu chí | Trọng số | Mô tả đánh giá |
| :--- | :---: | :--- |
| **1. Tính năng & Trải nghiệm App (App Functionality)** | **30%** | Ứng dụng chạy ổn định, không crash, các nút bấm hoạt động đúng logic, giao diện trực quan và dễ sử dụng. |
| **2. Kỹ năng Viết Đặc tả (Spec/PRD Writing)** | **20%** | Học viên có viết PRD mô tả tính năng ngắn gọn trước khi code; các tính năng được liệt kê rõ ràng và có logic. |
| **3. Quy trình Lặp Prompt (Prompting & Iteration)** | **20%** | Chứng minh được quá trình tương tác nhiều vòng với AI để sửa lỗi và nâng cấp (qua lịch sử chat hoặc giải thích của học viên). |
| **4. Kiểm soát & Duyệt Code (Review Habits)** | **15%** | Biết đọc lướt diff (so sánh thay đổi) trước khi Accept; biết sử dụng Git UI trong Cursor để Discard (hủy) khi AI làm hỏng code. |
| **5. Quản lý Ngữ cảnh (Context Memory)** | **15%** | Dự án có cấu hình tệp `CLAUDE.md` hoặc `.cursorrules` lưu trữ quy ước và lệnh chạy chính xác. |

---

## 🏆 2. CHI TIẾT THANG ĐIỂM ĐÁNH GIÁ (PERFORMANCE LEVELS)

### Tiêu chí 1: Tính năng & Trải nghiệm App (Trọng số 30%)
*   **Xuất sắc (A | 9-10đ)**: Ứng dụng chạy mượt mà, không phát sinh lỗi hiển thị hay logic. Giao diện đẹp mắt (áp dụng tốt CSS glassmorphism có sẵn).
*   **Đạt (B | 7-8đ)**: Ứng dụng chạy được, nút bấm chính hoạt động đúng logic. Có thể có lỗi nhỏ về khoảng cách hoặc giao diện chưa căn chỉnh hoàn hảo.
*   **Chưa đạt (C | <7đ)**: Ứng dụng bị trắng màn hình (crash) hoặc các nút tương tác cốt lõi không phản hồi. Giao diện vỡ cấu trúc nặng.

### Tiêu chí 2: Kỹ năng Viết Đặc tả (Trọng số 20%)
*   **Xuất sắc (A | 9-10đ)**: Viết PRD chi tiết, chỉ rõ mục tiêu ứng dụng, danh sách các nút bấm, sự kiện xảy ra khi click và trạng thái lưu trữ tạm thời (In-memory).
*   **Đạt (B | 7-8đ)**: Viết PRD ở mức đơn giản (ví dụ: mô tả bằng 1 đoạn văn ngắn hoặc gạch đầu dòng vài tính năng chính).
*   **Chưa đạt (C | <7đ)**: Không viết tài liệu đặc tả, trực tiếp prompt AI tự nghĩ tính năng và tự code ngay từ đầu.

### Tiêu chí 3: Quy trình Lặp Prompt (Trọng số 20%)
*   **Xuất sắc (A | 9-10đ)**: Thể hiện rõ tư duy "chia để trị" (slicing) — prompt AI làm từng phần nhỏ, chạy thử rồi mới prompt tiếp. Khi gặp lỗi, biết copy lỗi console gửi cho AI sửa.
*   **Đạt (B | 7-8đ)**: Prompt AI viết cả app trong 1-2 prompt dài. Gặp lỗi biết mô tả lại để AI sửa nhưng đôi khi prompt sửa lỗi còn mơ hồ.
*   **Chưa đạt (C | <7đ)**: Gặp lỗi không biết cách prompt tiếp để sửa, dẫn đến bỏ cuộc hoặc để AI sửa đè lỗi liên tục làm code nát hoàn toàn.

### Tiêu chí 4: Kiểm soát & Duyệt Code (Trọng số 15%)
*   **Xuất sắc (A | 9-10đ)**: Biết chỉ ra những dòng code AI viết thừa hoặc xóa nhầm code cũ để bắt AI sửa lại trước khi nhấn Accept. Thành thạo việc bấm Discard trên Git UI Cursor khi AI đi vào vòng lặp lỗi.
*   **Đạt (B | 7-8đ)**: Thỉnh thoảng đọc hiểu code AI thay đổi, biết nút Accept/Reject có tác dụng gì. Biết cách undo (quay lại) khi code lỗi nhưng chưa thuần thục Git UI.
*   **Chưa đạt (C | <7đ)**: Nhấn nút Accept All một cách mù quáng cho mọi đoạn code AI sinh ra, không biết cách quay lại trạng thái code cũ khi lỗi xảy ra.

### Tiêu chí 5: Quản lý Ngữ cảnh (Trọng số 15%)
*   **Xuất sắc (A | 9-10đ)**: Tự khởi tạo và điền đúng thông tin cấu trúc, lệnh chạy của dự án vào file `CLAUDE.md` hoặc `.cursorrules`. Biết tag `@CLAUDE.md` khi yêu cầu AI viết code.
*   **Đạt (B | 7-8đ)**: Có tạo file `CLAUDE.md` nhưng thông tin còn sơ sài (chỉ copy nguyên mẫu template mà không điền thông tin thực tế dự án).
*   **Chưa đạt (C | <7đ)**: Không tạo file quản lý context, để AI tự mò cấu trúc dự án ở mỗi phiên chat.

---

## 📋 3. PHIẾU ĐÁNH GIÁ MẪU (SAMPLE SCORECARD TEMPLATE)
*Giảng viên có thể copy mẫu này để đánh giá và phản hồi cho học viên:*

```markdown
# PHIẾU ĐÁNH GIÁ DỰ ÁN CUỐI KHÓA

*   **Tên Học Viên**: [Tên học viên]
*   **Tên Dự Án**: [Tên dự án, ví dụ: LingoCard]
*   **Người Chấm**: [Tên giảng viên]

### Điểm số chi tiết:
1.  **Tính năng & Trải nghiệm App (30%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét chi tiết]
2.  **Kỹ năng Viết Đặc tả (20%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét chi tiết]
3.  **Quy trình Lặp Prompt (20%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét chi tiết]
4.  **Kiểm soát & Duyệt Code (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét chi tiết]
5.  **Quản lý Ngữ cảnh (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [Nhận xét chi tiết]

### 🏆 Đánh giá chung:
*   **TỔNG ĐIỂM QUY ĐỔI**: [Tổng điểm, ví dụ: 8.5 / 10]
*   **Xếp Loại**: [Xuất Sắc / Đạt / Chưa Đạt]
*   **Lời khuyên cho Lộ trình tự học**: [Gợi ý học viên nên tập trung thêm vào kỹ năng nào (Git, Deploy, hay CSS)]
```
