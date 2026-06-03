# TIÊU CHÍ ĐÁNH GIÁ SẢN PHẨM CUỐI KHÓA (GRADING RUBRIC) — VIBE CODING 101

Bảng tiêu chí đánh giá này giúp Giảng viên (Instructor) và Mentor chấm điểm sản phẩm thực hành dự án cuối khóa của học viên trong chương trình **Vibe Coding 101** của CodeGym.

> [!IMPORTANT]
> **TRIẾT LÝ CHẤM ĐIỂM**: Đánh giá **năng lực làm chủ Cursor IDE, tư duy Vibe Coding, quy trình 5 bước và workflow 4 lớp có kỷ luật** của học viên. Không chấm điểm cú pháp viết tay vì học viên không lập trình thủ công. 

---

## 📊 1. BẢNG TIÊU CHÍ ĐÁNH GIÁ CỐT LÕI (CORE CRITERIA)

| Tiêu chí | Trọng số | Mô tả đánh giá |
| :--- | :---: | :--- |
| **1. Tính năng & Trải nghiệm App** | **30%** | Ứng dụng chạy trực tuyến ổn định, giao diện thân thiện, logic hoạt động đúng mô tả (lưu trữ in-memory ở Buổi 1, Local Storage ở Buổi 2 & 3). |
| **2. Kỹ năng Prompt & Vòng lặp 5 bước** | **20%** | Học viên biết viết prompt tiếng Việt rõ ràng, áp dụng vòng lặp 5 bước (Ý tưởng ➔ Prompt ➔ Thực thi ➔ Kiểm thử ➔ Lặp) để xây dựng và mở rộng ứng dụng qua nhiều vòng prompt liên tiếp. |
| **3. Sử dụng Cursor IDE & Modes** | **20%** | Sử dụng Cursor IDE thành thạo: Chat panel (`Cmd/Ctrl + L`), Composer/Agent mode (`Cmd/Ctrl + I`), nạp ngữ cảnh bằng `@` context tags, phân biệt Ask/Agent mode và biết đọc lỗi Chrome Console. |
| **4. Quy trình 4 lớp có kỷ luật** | **15%** | Áp dụng đầy đủ quy trình ở Buổi 3: Có tệp đặc tả ngắn `/docs/PRD.md`, dùng Plan Mode lập kế hoạch trước khi code, tạo file cấu hình `CLAUDE.md` / `Cursor Rules` ở thư mục gốc. |
| **5. Kiểm duyệt & Cứu hộ mã nguồn (Git)** | **15%** | Đọc soát kỹ màn hình so sánh Diff trước khi Accept; biết sử dụng rollback Git (Discard Changes trong Cursor) để cứu hộ dự án khi AI làm lỗi, thoát bẫy Fix Loop. |

---

## 🏆 2. CHI TIẾT THANG ĐIỂM ĐÁNH GIÁ (PERFORMANCE LEVELS)

### Tiêu chí 1: Tính năng & Trải nghiệm App (Trọng số 30%)
*   **Xuất sắc (9-10đ)**: Ứng dụng chạy mượt mà trực tuyến. Đầy đủ các chức năng tương tác (CRUD), giao diện hiện đại (Gam màu HSL hài hòa, bo góc tinh tế, Sleek Dark Mode), tích hợp thành công Local Storage hoạt động hoàn hảo, F5 trang web không bị mất dữ liệu.
*   **Đạt (7-8đ)**: Ứng dụng hoạt động trực tuyến ổn định, thực hiện đúng các chức năng tương tác cơ bản (In-memory hoặc Local Storage), giao diện dễ nhìn, không bị lỗi hiển thị.
*   **Chưa đạt (<7đ)**: Ứng dụng bị crash trắng màn hình hoặc không thể chạy được. Các nút bấm không hoạt động.

### Tiêu chí 2: Kỹ năng Prompt & Vòng lặp 5 bước (Trọng số 20%)
*   **Xuất sắc (9-10đ)**: Prompt tiếng Việt rõ ràng, chia nhỏ tính năng, có cấu trúc chặt chẽ. Thực hiện lặp nâng cấp giao diện và tính năng thành công qua nhiều vòng prompt liên tiếp mà không làm hỏng tính năng cũ.
*   **Đạt (7-8đ)**: Prompt mô tả được ý tưởng cốt lõi, áp dụng được quy trình 5 bước cơ bản để tạo app và điều chỉnh giao diện thô.
*   **Chưa đạt (<7đ)**: Prompt quá mơ hồ hoặc viết prompt khổng lồ đòi hỏi AI tạo ra ứng dụng hoàn hảo ngay từ câu lệnh đầu tiên, dễ dẫn đến lỗi crash.

### Tiêu chí 3: Sử dụng Cursor IDE & Modes (Trọng số 20%)
*   **Xuất sắc (9-10đ)**: Sử dụng thành thạo chat panel và Composer/Agent mode. Sử dụng chính xác `@` context tags nạp các file cần sửa đổi. Biết mở Inspect Chrome Console, phát hiện lỗi đỏ và copy lỗi nạp vào Cursor chat panel để tự sửa lỗi.
*   **Đạt (7-8đ)**: Biết dùng Cursor chat panel và Composer để tạo/sửa code, sử dụng được tag `@Files` nạp ngữ cảnh cơ bản và tự xử lý các lỗi đơn giản.
*   **Chưa đạt (<7đ)**: Không quen thuộc với phím tắt Cursor, không biết dùng `@` tag hoặc không biết chẩn đoán lỗi bằng Chrome Console.

### Tiêu chí 4: Quy trình 4 lớp có kỷ luật (Trọng số 15%)
*   **Xuất sắc (9-10đ)**: Tạo file `/docs/PRD.md` mô tả rõ ràng nghiệp vụ. Sử dụng Plan Mode lập kế hoạch từng bước trước khi Agent thực thi code. Tạo và duy trì file `CLAUDE.md` / `Cursor Rules` chi tiết quy định styling và lệnh dev.
*   **Đạt (7-8đ)**: Có viết PRD ngắn gọn lưu tại `/docs/PRD.md` và tạo file `CLAUDE.md` cơ bản chứa lệnh dev và styling rules.
*   **Chưa đạt (<7đ)**: Không viết tài liệu PRD, không tạo tệp quản lý ngữ cảnh CLAUDE.md, khiến AI Agent dễ ảo tưởng cấu trúc dự án.

### Tiêu chí 5: Kiểm duyệt & Cứu hộ mã nguồn (Trọng số 15%)
*   **Xuất sắc (9-10đ)**: Thể hiện thói quen rà soát tốt: đọc màn hình so sánh Diff trước khi nhấn Accept, reject code không tối ưu. Thành thạo kỹ năng Discard Changes trong tab Source Control để rollback mã nguồn khi AI đi vào vòng lặp lỗi (Fix Loop).
*   **Đạt (7-8đ)**: Hiểu màn hình so sánh Diff, biết nút Accept/Reject. Biết cách bấm Discard Changes để rollback dự án khi app bị hỏng do AI viết code sai.
*   **Chưa đạt (<7đ)**: Nhấn nút Accept All mù quáng, không biết cách rollback mã nguồn làm crash dự án và không thể demo.

---

## 📋 3. PHIẾU ĐÁNH GIÁ MẪU (SCORECARD TEMPLATE)
*Giảng viên/Mentor sao chép mẫu này để chấm điểm dự án cho học viên:*

```markdown
# PHIẾU ĐÁNH GIÁ DỰ ÁN CUỐI KHÓA — VIBE CODING 101

*   **Tên Học Viên**: [Tên học viên]
*   **Tên Dự Án**: [Tên dự án, ví dụ: LingoCard / Pomodoro Focus]
*   **Người Chấm**: [Tên mentor/giảng viên]
*   **Liên kết Preview/Deploy**: [Link chạy thử app]

### Điểm số chi tiết:
1.  **Tính năng & Trải nghiệm App (30%)**: [Điểm số / 10]
    *   *Nhận xét*: [Tính năng, giao diện, lưu trữ Local Storage]
2.  **Kỹ năng Prompt & Vòng lặp 5 bước (20%)**: [Điểm số / 10]
    *   *Nhận xét*: [Độ chi tiết của prompt, số lần lặp cải tiến thành công]
3.  **Sử dụng Cursor IDE & Modes (20%)**: [Điểm số / 10]
    *   *Nhận xét*: [Sử dụng chat panel, Composer/Agent, tag @, debug qua console]
4.  **Quy trình 4 lớp có kỷ luật (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [File PRD.md, sử dụng Plan Mode, file CLAUDE.md/Cursor Rules]
5.  **Kiểm duyệt & Cứu hộ mã nguồn (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [Kỹ năng rà soát Diff và Git Discard Changes rollback]

### 🏆 Đánh giá chung:
*   **TỔNG ĐIỂM QUY ĐỔI**: [Tổng điểm, ví dụ: 8.8 / 10]
*   **Xếp Loại**: [Xuất Sắc / Đạt / Chưa Đạt]
*   **Lời khuyên/Định hướng tiếp theo**: [Lời khuyên của mentor dành cho học viên học tiếp nâng cấp lên full-stack]
```
