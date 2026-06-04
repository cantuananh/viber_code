# TIÊU CHÍ ĐÁNH GIÁ NĂNG LỰC & BẢNG ĐIỂM CUỐI KHÓA (ASSESSMENT & GRADING RUBRIC) — VIBE CODING 101

Tài liệu này được hợp nhất từ bảng tiêu chí đánh giá năng lực và thang chấm điểm chi tiết của CodeGym, dùng để Mentor và Giảng viên (Instructor) thực hiện đánh giá, cho điểm sản phẩm dự án tốt nghiệp của học viên.

> [!IMPORTANT]
> **TRIẾT LÝ ĐÁNH GIÁ CỐT LÕI**:
> *   **Đánh giá quy trình & tư duy điều phối**: Chấm điểm dựa trên cách học viên lập kế hoạch, sử dụng các công cụ AI và kiểm soát chất lượng đầu ra. Tuyệt đối không chấm điểm cú pháp viết tay vì học viên không tự viết code thủ công.
> *   **Sử dụng thang điểm trọng số**: Điểm số được tính dựa trên 6 tiêu chí cốt lõi của khóa học giúp phản ánh chính xác năng lực thực chiến của học viên.

---

## 📊 1. BẢNG TIÊU CHÍ ĐÁNH GIÁ TRỌNG SỐ (CORE CRITERIA)

| Tiêu chí | Trọng số | Chưa Đạt (Needs Improvement) | Đạt (Competent / Pass) | Xuất sắc (Excellent / Mastery) |
| :--- | :---: | :--- | :--- | :--- |
| **1. Tính năng & Mức độ hoàn thiện** | **30%** | Ứng dụng bị lỗi crash nặng, không chạy được hoặc thiếu hơn 50% tính năng mô tả trong PRD. | Ứng dụng chạy trực tuyến ổn định, thực hiện đúng các chức năng tương tác cơ bản (lưu trữ in-memory ở Buổi 1, Local Storage ở Buổi 2 & 3). | Giao diện hiện đại (HSL hài hòa, bo góc tinh tế, Dark Mode), tích hợp Local Storage bền vững, F5 trang không mất dữ liệu, được deploy hoàn tất. |
| **2. Kỹ năng Prompt & Vòng lặp 5 bước** | **20%** | Prompt mơ hồ hoặc viết prompt khổng lồ yêu cầu AI làm cả app ngay từ đầu dẫn đến crash; không biết lặp cải tiến. | Prompt tiếng Việt rõ ràng, mô tả được ý tưởng cốt lõi, biết áp dụng quy trình 5 bước để xây dựng và điều chỉnh giao diện thô. | Prompt có cấu trúc chịu lực chặt chẽ, chia nhỏ tính năng tốt, lặp nâng cấp giao diện & logic qua nhiều vòng prompt mà không hỏng tính năng cũ. |
| **3. Sử dụng Cursor IDE & Modes** | **15%** | Không quen thuộc với phím tắt Cursor, không biết dùng `@` tag hoặc không biết chẩn đoán lỗi bằng Chrome Console. | Biết sử dụng Cursor chat panel và Composer để tạo/sửa code, sử dụng được tag `@Files` nạp ngữ cảnh cơ bản và tự xử lý lỗi đơn giản. | Sử dụng thành thạo phím tắt, phối hợp nạp ngữ cảnh linh hoạt (`@Files`, `@Folders`, `@Web`). Biết tự chẩn đoán lỗi qua log Chrome Console để dán vào Cursor sửa lỗi. |
| **4. Đọc hiểu kiến trúc & Giải thích** | **10%** | Không giải thích được cấu trúc cơ bản của ứng dụng; không chỉ ra được nơi dữ liệu lưu trữ. | Chỉ ra được luồng chạy dữ liệu cơ bản (Ví dụ: "Khi click lưu, Frontend cập nhật vào React state và ghi vào Local Storage trình duyệt"). | Giải thích cặn kẽ cấu trúc các tệp tin trong mã nguồn, cơ chế lưu trữ của Local Storage và các quy chuẩn cấu hình dự án ghi trong `CLAUDE.md`. |
| **5. Quy trình 4 lớp & Tài liệu** | **10%** | Không viết tài liệu PRD hoặc PRD viết quá mơ hồ; không có tệp cấu hình bộ nhớ `CLAUDE.md` / `Cursor Rules`. | Có tệp đặc tả ngắn gọn lưu tại `/docs/PRD.md` mô tả các tính năng chính và tạo file `CLAUDE.md` cơ bản chứa lệnh dev và styling rules. | Viết PRD chi tiết, dùng Plan Mode của Composer để lập kế hoạch trước khi code; duy trì file `CLAUDE.md` chi tiết quy định styling và lệnh dev. |
| **6. Kiểm duyệt & Cứu hộ (Git)** | **15%** | Nhấn "Accept All" mù quáng; khi dự án bị lỗi nặng do AI viết bừa không biết cách khôi phục lại mã nguồn. | Hiểu màn hình so sánh Diff (hiển thị dòng xanh/đỏ); biết cách bấm **Discard Changes** (rollback) trên tab Source Control của Cursor khi app bị lỗi. | Rà soát kế hoạch kỹ trước khi Agent sinh code; chủ động reject code không tối ưu; sử dụng thành thạo Git rollback để khôi phục mã nguồn, thoát bẫy Fix Loop. |

---

## 🏆 2. HƯỚNG DẪN XẾP LOẠI TỐT NGHIỆP

Mentor/Giảng viên tổng hợp kết quả của 6 tiêu chí để đánh giá xếp loại cuối khóa cho học viên:

*   **Xếp loại: XUẤT SẮC (Excellent Graduate)**:
    *   Tổng điểm quy đổi đạt từ **9.0 / 10** trở lên.
    *   Bắt buộc đạt mức **Xuất sắc** ở hai tiêu chí cốt lõi: *1. Tính năng & Mức độ hoàn thiện* và *6. Kiểm duyệt & Cứu hộ (Git)*.
    *   Học viên nộp đầy đủ Hồ sơ dự án tốt nghiệp gồm mã nguồn sạch, file `PRD.md`, file `CLAUDE.md` và lịch sử Git rõ ràng.
*   **Xếp loại: ĐẠT (Standard Graduate)**:
    *   Tổng điểm quy đổi đạt từ **7.0 / 10** đến dưới **9.0 / 10**.
    *   Không có tiêu chí nào ở mức *Chưa Đạt* (chấp nhận tối đa 1 tiêu chí ở mức Chưa Đạt nếu được bù đắp bởi ít nhất 1 tiêu chí ở mức Xuất sắc, và ứng dụng chính bắt buộc phải chạy ổn định).
*   **Xếp loại: CHƯA ĐẠT (Needs Improvement)**:
    *   Tổng điểm quy đổi dưới **7.0 / 10**, hoặc có từ 2 tiêu chí trở lên ở mức *Chưa Đạt*.
    *   Ứng dụng chính bị crash trắng trang không thể hoạt động và không có phương án rollback.
    *   *Hướng xử lý*: Mentor hướng dẫn học viên thực hiện rollback code về trạng thái chạy tốt gần nhất, đơn giản hóa tính năng và thực hiện lại quy trình.

---

## 📋 3. PHIẾU ĐÁNH GIÁ MẪU (SCORECARD TEMPLATE)

*Mentor/Giảng viên sao chép mẫu dưới đây để chấm điểm dự án cho học viên:*

```markdown
# PHIẾU ĐÁNH GIÁ DỰ ÁN CUỐI KHÓA — VIBE CODING 101

*   **Tên Học Viên**: [Tên học viên]
*   **Tên Dự Án**: [Tên dự án, ví dụ: LingoCard / Pomodoro Focus]
*   **Người Chấm**: [Tên mentor/giảng viên]
*   **Liên kết Preview/Deploy**: [Link chạy thử app]

### Điểm số chi tiết (Thang điểm 10):
1.  **Tính năng & Mức độ hoàn thiện (30%)**: [Điểm số / 10]
    *   *Nhận xét*: [Giao diện, tính năng tương tác, lưu trữ Local Storage]
2.  **Kỹ năng Prompt & Vòng lặp 5 bước (20%)**: [Điểm số / 10]
    *   *Nhận xét*: [Độ chi tiết của prompt, số lần lặp cải tiến và xử lý logic]
3.  **Sử dụng Cursor IDE & Modes (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [Thao tác Composer/Agent, phím tắt, tag @, debug qua Chrome Console]
4.  **Đọc hiểu kiến trúc & Giải thích (10%)**: [Điểm số / 10]
    *   *Nhận xét*: [Mức độ hiểu cấu trúc tệp tin và luồng dữ liệu]
5.  **Quy trình 4 lớp & Tài liệu (10%)**: [Điểm số / 10]
    *   *Nhận xét*: [Độ rõ ràng của PRD.md, cấu hình CLAUDE.md và Plan Mode]
6.  **Kiểm duyệt & Cứu hộ (Git) (15%)**: [Điểm số / 10]
    *   *Nhận xét*: [Kỹ năng rà soát Diff và Git Discard Changes rollback]

### 🏆 Đánh giá chung:
*   **TỔNG ĐIỂM QUY ĐỔI**: [Tổng điểm = (C1*0.3) + (C2*0.2) + (C3*0.15) + (C4*0.1) + (C5*0.1) + (C6*0.15)]
*   **Xếp Loại**: [Xuất Sắc / Đạt / Chưa Đạt]
*   **Lời khuyên/Định hướng của Mentor**: [Lời khuyên nâng cấp dự án hoặc học lên lộ trình nâng cao]
```
