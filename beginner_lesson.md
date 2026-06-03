# BÀI HỌC CƠ BẢN: NHẬP MÔN VIBE CODING 101

Bài học này được thiết kế đặc biệt thân thiện dành cho những người mới bắt đầu bước vào thế giới **Vibe Coding**. Bạn không cần có bất kỳ kiến thức nền tảng nào về lập trình truyền thống để tiếp thu và thực hành nội dung dưới đây.

---

## 🟩 PHẦN 1: TƯ DUY VÀ VÒNG LẶP 5 BƯỚC CỐT LÕI (Buổi 1)

### 1. Vibe Coding & Vibe Coders là gì?
*   **Vibe Coding**: Mô hình phát triển phần mềm bằng ngôn ngữ tự nhiên, trong đó con người giữ vai trò Kiến trúc sư/Người điều phối (Orchestrator/Architect), còn AI đóng vai trò người thực thi sinh mã (Executor).
*   **Vibe Coders**: Những người tự tay thiết kế và tạo dựng ứng dụng, sản phẩm số theo mong muốn nhờ sự hỗ trợ của AI mà không cần viết code thủ công.
*   **Nguồn gốc & Xu hướng**: Thuật ngữ được đặt ra bởi **Andrej Karpathy** (Cựu Giám đốc AI Tesla & Đồng sáng lập OpenAI). Từ điển **Collins Dictionary** đã chọn "vibe coding" làm **Từ của năm 2025** nhờ sự bùng nổ của nó toàn cầu.

### 2. Vòng lặp 5 bước của Vibe Coding
Đây là quy trình cốt lõi giúp bạn tự tay phát triển ứng dụng cá nhân đầu tiên từ ý tưởng:
1.  **Ý tưởng (Idea)**: Xác định rõ tính năng cụ thể muốn xây dựng (Ví dụ: app học từ vựng LingoCard).
2.  **Mô tả (Prompt)**: Viết yêu cầu bằng tiếng Việt rõ ràng, ngắn gọn và chia nhỏ các bước.
3.  **Thực thi (Execute)**: Đưa prompt vào các công cụ sinh giao diện (v0.dev / Lovable.dev) để AI viết code.
4.  **Kiểm thử (Test)**: Chạy thử ứng dụng trên trình duyệt, nhấn thử các nút xem hoạt động đúng logic không.
5.  **Lặp & Mở rộng (Iterate)**: Nhập tiếp prompt để tinh chỉnh giao diện, sửa lỗi hoặc thêm tính năng tiếp theo.

---

## 🟨 PHẦN 2: LÀM CHỦ CURSOR IDE & LƯU TRỮ LOCAL STORAGE (Buổi 2)

### 1. Phím tắt Cursor IDE cốt lõi
*   **Mở Chat Panel (`Cmd/Ctrl + L`)**: Khung hỏi đáp hỗ trợ tìm hiểu code, giải thích hoặc sửa lỗi nhỏ. Sử dụng ở chế độ **Ask Mode**.
*   **Mở Composer (`Cmd/Ctrl + I`)**: Chế độ Agent đa file thông minh, tự động sửa đổi và tạo mới nhiều tệp tin. Sử dụng ở chế độ **Agent Mode**.
*   **Nạp ngữ cảnh (`@` tag)**: Gõ phím `@` để nạp các file (`@Files`), thư mục (`@Folders`) làm ngữ cảnh chính xác cho AI.
*   **Phân biệt Ask vs Agent**: Ask Mode chỉ giải thích bằng chữ; Agent Mode trực tiếp ghi/sửa code trong file.

### 2. Lưu trữ dữ liệu Local Storage
*   Mặc định, dữ liệu lưu trong bộ nhớ tạm (React State) sẽ bị mất khi bạn tải lại trang (F5).
*   **Local Storage** là bộ nhớ của trình duyệt giúp lưu trữ dữ liệu tại chỗ bền vững. Bạn sử dụng Cursor Composer yêu cầu: *"Hãy sửa `@App.tsx` lưu danh sách dữ liệu vào Local Storage để khi F5 tải lại trang không bị mất dữ liệu."*

### 3. Quy trình tự sửa lỗi qua Chrome Console
Khi ứng dụng bị hỏng hoặc nút bấm không hoạt động:
1.  Nhấp chuột phải vào trang web ➔ Chọn **Inspect** (Kiểm tra) ➔ tab **Console**.
2.  Tìm các thông báo lỗi màu đỏ. Sao chép (Copy) toàn bộ log lỗi đó.
3.  Dán vào Cursor Chat panel (`Cmd/Ctrl + L`) kèm prompt: *"Trình duyệt báo lỗi này: [dán lỗi]. Hãy giải thích nguyên nhân và cách sửa lỗi."*

---

## 🟦 PHẦN 3: WORKFLOW 4 LỚP CHUYÊN NGHIỆP (Buổi 3)

Để phát triển dự án bền vững và có kỷ luật, bạn cần áp dụng Workflow 4 lớp:

1.  **Lớp 1: PRD/Spec (Viết Đặc tả ngắn)**: Tạo file `/docs/PRD.md` ghi rõ yêu cầu nghiệp vụ, giao diện của tính năng trước khi code, giúp AI định hướng chính xác, tránh tự bịa tính năng.
2.  **Lớp 2: Plan (Lập kế hoạch)**: Mở Composer, nạp `@docs/PRD.md` ở chế độ **Plan Mode** và yêu cầu AI lên kế hoạch sửa file. Học viên rà soát và duyệt kế hoạch trước khi cho AI code.
3.  **Lớp 3: Context Control (Bộ nhớ CLAUDE.md)**: Tạo tệp `CLAUDE.md` ở thư mục gốc chứa các lệnh dev (`npm run dev`) và quy chuẩn thiết kế CSS để AI luôn tuân thủ mỗi khi mở chat mới.
4.  **Lớp 4: Review & Rollback (Kiểm soát Git)**:
    *   Rà soát màn hình so sánh **Diff** (dòng đỏ bị xóa, dòng xanh thêm mới) kỹ càng trước khi bấm **Accept**.
    *   Nếu AI sửa lỗi vòng quanh làm hỏng app nặng hơn (Fix Loop): Mở tab **Source Control** (bên trái Cursor), chọn tệp bị lỗi và bấm **Discard Changes** (Rollback Git) để quay về trạng thái chạy tốt gần nhất.

---

## 🏆 PHẦN 4: 10 QUY TẮC VÀNG CHO VIBE CODER

1.  **AI chắc chắn sẽ sinh lỗi**: AI giỏi dựng khung lớn nhưng hay mắc các lỗi chính tả giao diện chi tiết. Hãy luôn kiểm thử và đọc soát code.
2.  **Cấm prompt "một phát ăn ngay"**: Không bao giờ yêu cầu AI làm cả một ứng dụng khổng lồ trong một câu lệnh. Hãy chia nhỏ tính năng.
3.  **PRD tiết kiệm 80% thời gian**: Viết rõ các tính năng và logic bằng tiếng Việt trước khi code vào file `/docs/PRD.md`.
4.  **Luôn bắt AI lập kế hoạch trước khi code**: Yêu cầu AI đề xuất các file cần sửa trước (Plan Mode) để bạn duyệt rồi mới thực thi.
5.  **Kiểm duyệt kỹ màn hình so sánh Diff**: Rà soát từng dòng đỏ và xanh trước khi bấm Accept.
6.  **Cung cấp ngữ cảnh chính xác**: Sử dụng các thẻ tag `@` trong Cursor chat để chỉ định đúng file tham chiếu, tránh AI bị ảo tưởng.
7.  **Lưu trữ dữ liệu có lộ trình**: Bắt đầu bằng việc lưu dữ liệu tạm thời (Local Storage / In-memory) trên Frontend trước để kiểm tra logic.
8.  **Git Rollback (Discard Changes) là phao cứu sinh**: Khi AI sửa lỗi làm hỏng app nặng, hãy Discard Changes trong tab Source Control để quay về trạng thái hoạt động tốt gần nhất.
9.  **Sử dụng AI đúng việc**: Lovable/v0 để dựng giao diện thô ban đầu; Cursor IDE để tinh chỉnh logic chi tiết và sửa lỗi.
10. **Tư duy sản phẩm và logic quan trọng hơn cú pháp**: Khả năng mô tả logic bằng ngôn ngữ tự nhiên quan trọng hơn việc nhớ cú pháp code.
