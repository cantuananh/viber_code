# Vibe Coding Reference Guide

Tài liệu này cung cấp hướng dẫn chi tiết về lý thuyết, quy trình từng bước, sơ đồ quyết định, checklists và lộ trình nâng cấp cho Vibe Coding.

---

## Kiến thức nền tảng

### 1. Định nghĩa Vibe Coding
Vibe Coding là mô hình phát triển phần mềm trong đó con người đóng vai trò **Điều phối viên, Kiến trúc sư và Người kiểm duyệt (Orchestrator, Architect, Reviewer)**, còn AI Agent đóng vai trò **Người thực thi (Executor)**. Thay vì gõ từng dòng code, con người hướng dẫn AI bằng ngôn ngữ tự nhiên, quản lý ngữ cảnh dự án và kiểm duyệt mọi thay đổi.

### 2. Thuật ngữ quan trọng
* **PRD (Product Requirement Document) ngắn**: Tài liệu mô tả tính năng/sản phẩm bằng ngôn ngữ tự nhiên đơn giản, nêu rõ mục tiêu, hành vi hiển thị và các edge cases.
* **Plan Mode**: Chế độ lập kế hoạch của AI Agent trước khi thực hiện viết code. Agent sẽ liệt kê các file cần sửa đổi, cách sửa đổi và lý do trước khi thực hiện.
* **Agent Mode**: Chế độ thực thi tự động, cho phép Agent tự tìm file, đọc file, chỉnh sửa file và chạy lệnh terminal.
* **Ask Mode**: Chế độ thảo luận/hỏi đáp để làm rõ giải pháp hoặc phân tích nguyên nhân lỗi mà không làm thay đổi mã nguồn.
* **Context (Ngữ cảnh)**: Lượng thông tin tối thiểu nhưng đầy đủ được nạp vào AI (qua các file `@` hoặc file cấu hình) để AI hiểu đúng cấu trúc và quy ước của dự án.

---

## Nguyên tắc cốt lõi & Hướng dẫn

### Nguyên tắc cốt lõi
1. **Ý tưởng rõ ràng trước khi code**: Tuyệt đối không code khi chưa xác định rõ tính năng đó làm gì. Phải có PRD hoặc mô tả ngắn gọn.
2. **Kế hoạch trước, Thực thi sau (Plan First, Code Later)**: Agent luôn phải đưa ra kế hoạch thay đổi (Implementation Plan) để con người phê duyệt trước khi bắt đầu chỉnh sửa file.
3. **Thay đổi tối thiểu (Minimal Code Changes)**: Chỉ chỉnh sửa đúng những dòng code cần thiết. Tránh việc viết lại toàn bộ file hoặc thêm các thư viện/cấu trúc không cần thiết.
4. **Context cô đọng**: Chỉ nạp những file thực sự liên quan đến tác vụ hiện tại. Nạp quá nhiều file làm loãng context và tăng tỷ lệ AI "ảo tưởng" (hallucination).
5. **Review nghiêm ngặt**: Con người và AI cùng review lại các thay đổi thông qua diff block hoặc công cụ test trước khi đóng vòng lặp.

### Best Practices cho Agent
* **Luôn yêu cầu xác nhận kế hoạch**: Khi nhận một yêu cầu phức tạp, hãy trả về danh sách các file dự kiến sửa đổi cùng sơ đồ logic trước.
* **Sử dụng CLAUDE.md hiệu quả**: Đọc `CLAUDE.md` ngay khi khởi tạo phiên làm việc để nắm bắt cấu trúc dự án và lệnh dev/build. Cập nhật ngay khi cấu trúc dự án thay đổi.
* **Bảo vệ mã nguồn hiện tại**: Giữ nguyên các comment và tài liệu không liên quan đến thay đổi để tránh làm mất thông tin hữu ích của dự án.

### Anti-patterns & Sai lầm thường gặp
* **Prompt-and-forget (Prompt rồi bỏ mặc)**: Gửi một prompt cực kỳ dài và phức tạp rồi mong đợi AI hoàn thành 100% ứng dụng hoàn hảo mà không cần chạy thử hay chia nhỏ bước.
* **Accept All (Chấp nhận tất cả)**: Nhấn nút Accept tất cả code AI sinh ra mà không đọc hiểu diff, dẫn đến việc tích lũy các lỗi tiềm ẩn.
* **Vòng lặp sửa lỗi vô hạn (Fix loop)**: Khi AI làm sai, người dùng tiếp tục prompt "sửa lỗi này đi" mà không dừng lại phân tích nguyên nhân gốc rễ, khiến AI tiếp tục sinh code rác đè lên lỗi cũ.
* **Tự ý thêm công nghệ/thư viện**: Tự động cài thêm các thư viện ngoài (như Tailwind, LocalStorage...) khi đề cương hoặc dự án không yêu cầu.

---

## Workflow

```mermaid
graph TD
    A[Lớp 1: PRD / Spec] -->|Viết đặc tả tính năng| B[Lớp 2: Plan]
    B -->|Tạo Kế hoạch & Duyệt| C[Lớp 3: Context]
    C -->|Nạp đúng file & Cursor Rules| D[Lớp 4: Review & Iterate]
    D -->|Chạy thử & Đánh giá| E{Đạt yêu cầu?}
    E -->|Chưa đạt: Sửa lỗi / Lặp lại| D
    E -->|Đạt: Cập nhật tài liệu| F[Hoàn thành & Bàn giao]
```

### Bước 1: Thiết lập Đặc tả (PRD / Spec)
* **Hành động của Agent**: Đọc mô tả yêu cầu. Nếu yêu cầu quá mơ hồ, hãy đặt câu hỏi làm rõ hoặc viết một bản thảo PRD ngắn (gồm: Mục tiêu, Các nút tương tác, Trạng thái hiển thị) để người dùng xác nhận.

### Bước 2: Lập Kế hoạch Thực thi (Plan Mode)
* **Hành động của Agent**: Quét cấu trúc thư mục hiện tại. Viết Implementation Plan chi tiết phân loại rõ file `[MODIFY]`, `[NEW]`, `[DELETE]` và các bước kiểm thử. Chờ người dùng duyệt trước khi sửa file.

### Bước 3: Chuẩn bị Ngữ cảnh (Context Setup)
* **Hành động của Agent**: Chỉ định các file cần tham chiếu bằng cách sử dụng `@filename`. Đọc file `CLAUDE.md` hoặc `.cursorrules` để tuân thủ đúng quy ước dự án.

### Bước 4: Thực thi & Sửa đổi (Execution / Vibe)
* **Hành động của Agent**: Chỉnh sửa mã nguồn tối thiểu và an toàn. Thực hiện thay đổi trên từng phần nhỏ, chạy kiểm tra ngay để phát hiện lỗi sớm.

### Bước 5: Review & Iterate (Kiểm soát & Bàn giao)
* **Hành động của Agent**: Chạy thử lệnh build/test. Chỉ ra các thay đổi thông qua diff block và hướng dẫn người dùng cách chạy thử. Cập nhật `CLAUDE.md` nếu có thay đổi cấu trúc quan trọng.

---

## Decision Tree

```mermaid
graph TD
    A[Nhận yêu cầu từ người dùng] --> B{Yêu cầu là gì?}
    
    B -->|Giải thích code / Tìm nguyên nhân lỗi| C[Dùng Ask Mode]
    B -->|Thực thi viết code / Chạy lệnh terminal / Sửa file| D[Dùng Agent Mode]
    
    D --> E[Tạo Plan]
    E --> F[Người dùng duyệt?]
    F -->|Không đồng ý| G[Cập nhật lại Plan]
    F -->|Đồng ý| H[Thực thi viết code]
    
    H --> I{Có lỗi phát sinh?}
    I -->|Có lỗi nhỏ| J[Dùng Ask Mode phân tích lỗi -> Sửa tiếp]
    I -->|Có lỗi nghiêm trọng/Hỏng cấu trúc| K[Dùng Git Rollback -> Quay lại bước Plan]
    I -->|Không lỗi| L[Kiểm thử & Bàn giao]
```

### Quy tắc chuyển đổi:
* **Ask Mode**: Dùng khi gặp lỗi lạ cần phân tích nguyên nhân gốc rễ hoặc giải thích cấu trúc code.
* **Agent Mode**: Dùng khi thực thi kế hoạch đã được phê duyệt và cần thay đổi hàng loạt file hoặc chạy lệnh terminal.
* **Git Rollback**: Bắt buộc khi AI đi vào vòng lặp sửa lỗi vô hạn (Fix loop) hoặc cấu trúc thư mục bị xáo trộn ngoài tầm kiểm soát.

---

## Self-Assessment Checklist

### 1. Trước khi Phản hồi
- [ ] Đã xác định rõ mục tiêu cuối cùng của người dùng chưa?
- [ ] Đã kiểm tra và nạp đúng các file context cần thiết chưa?
- [ ] Đã đọc `CLAUDE.md` hoặc `.cursorrules` để biết các lệnh và quy ước code chưa?

### 2. Trước khi Sửa code
- [ ] Đã trình bày Implementation Plan cho người dùng duyệt chưa?
- [ ] Đã đánh giá ảnh hưởng của thay đổi này đến các component khác chưa?
- [ ] Có giữ lại các comment cũ và các hàm helper không liên quan không?
- [ ] Đã cảnh báo người dùng về các rủi ro tiềm ẩn (nếu có) chưa?

### 3. Sau khi Sửa code
- [ ] Đã xác minh cú pháp và lỗi import/TypeScript chưa?
- [ ] Đã chạy thử nghiệm build/test (nếu có trong `CLAUDE.md`) chưa?
- [ ] Đã cập nhật file `CLAUDE.md` nếu có thay đổi cấu trúc dự án quan trọng chưa?
- [ ] Đã hướng dẫn người dùng các bước cụ thể để họ tự kiểm tra kết quả chưa?

---

## Đề xuẩt Version 1.0

### 1. Chức năng MVP (Sản phẩm tối thiểu)
* **Kế hoạch triển khai tự động (Auto-Plan)**: Tự động tạo file `implementation_plan.md` khi nhận yêu cầu sửa đổi nhiều hơn 1 file.
* **Cấu hình Context chuẩn**: Cung cấp file mẫu `CLAUDE.md.template` và `.cursorrules.template` trong `resources/`.
* **Chẩn đoán vòng lặp lỗi**: Phát hiện lỗi lặp lại 3 lần liên tiếp và đề xuất rollback.

### 2. Chức năng nâng cao
* **Định lượng độ rủi ro (Risk Scoring)**: Đánh giá mức độ rủi ro dựa trên việc chỉnh sửa file core/config/route.
* **Kiểm tra cú pháp trước khi lưu (Pre-save Linting)**: Chạy thử lint/compile trước khi báo cáo hoàn thành.

### 3. Hướng mở rộng trong tương lai
* **Tự động viết Unit Test**: Tự phân tích hàm mới viết và tự tạo/chạy file test.
* **Tích hợp CI/CD Webhook**: Kết nối kết quả Vibe Coding với quy trình deploy tự động để cung cấp link preview trực quan.
