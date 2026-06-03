# TRANG TRA CỨU NHANH (STUDENT CHEAT SHEET) — VIBE CODING 101

Tài liệu bỏ túi giúp bạn tra cứu nhanh các phím tắt, mẫu prompt và nguyên tắc cốt lõi khi thực hành Vibe Coding phối hợp bộ công cụ **AI Agent Squad**.

---

## ⌨️ 1. BẢNG PHÍM TẮT CURSOR IDE CỐT LÕI

| Thao tác | Phím tắt macOS | Phím tắt Windows/Linux | Tác dụng |
| :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Cmd + L` | `Ctrl + L` | Khung chat với AI bên phải để hỏi đáp hoặc viết code. |
| **Sửa code tại dòng** | `Cmd + K` | `Ctrl + K` | Bôi đen đoạn code cần sửa và yêu cầu AI sửa trực tiếp. |
| **Mở Composer** | `Cmd + I` | `Ctrl + I` | Khung Agent Mode thông minh sửa đổi đồng loạt nhiều file. |
| **Nạp Context (Ngữ cảnh)** | Gõ `@` trong chat | Gõ `@` trong chat | Tag nhanh tệp tin (`@Files`), thư mục (`@Folders`), trang web (`@Web`). |
| **Mở File nhanh** | `Cmd + P` | `Ctrl + P` | Tìm kiếm và mở nhanh các file trong dự án bằng cách gõ tên. |
| **Đọc lỗi Console** | `Cmd + Option + I` | `Ctrl + Shift + I` | Mở tab Inspect F12 của Chrome, chọn tab **Console** xem lỗi đỏ. |

---

## 💬 2. MẪU PROMPT CỐT LÕI (COPY & PASTE)

### 📝 Lớp 1: Khởi tạo PRD (Sử dụng kỹ năng `/to-prd` từ `mattpocock/skills`)
> Gõ lệnh `/to-prd` vào khung chat AI sau khi đã thảo luận xong ý tưởng thô của bạn:
> *"Tôi muốn làm một ứng dụng [Tên ứng dụng]. Hãy hỗ trợ tôi chuyển đổi ý tưởng thô và bối cảnh trao đổi hiện tại thành tài liệu đặc tả yêu cầu sản phẩm (PRD) chi tiết."*
> *(Sau khi Agent sinh xong, file PRD sẽ tự động được viết và lưu vào thư mục `/docs/`, có thể là `/docs/PRD.md` hoặc chia nhỏ theo tính năng như `/docs/prd-auth.md`)*

### 🧱 Lớp 2: Phân rã thành các Issue nhỏ (Sử dụng kỹ năng `/to-issues` từ `mattpocock/skills`)
> Gõ lệnh `/to-issues` trong khung chat sau khi đã chốt tài liệu PRD:
> *"Hãy đọc các tài liệu PRD của tôi tại thư mục `@docs` và dùng kỹ năng /to-issues để phân tách thành các issue độc lập, dạng lát cắt dọc (Tracer Bullets) có tiêu chí Acceptance Criteria chi tiết cho từng phần."*

### 📐 Lớp 3: Vẽ phác thảo giao diện & Luồng đi (Sử dụng Excalidraw MCP)
> *"Hãy sử dụng công cụ Excalidraw MCP để vẽ phác thảo cấu trúc giao diện (Wireframe) cho màn hình chính của ứng dụng [Tên app], tương ứng với Issue [tên issue]..."*
> hoặc:
> *"Hãy dùng Excalidraw MCP vẽ sơ đồ luồng dữ liệu di chuyển từ Form nhập liệu của người dùng, đi qua Local Storage và hiển thị ngược lại lên giao diện (User Flow Diagram) để tôi dễ hình dung."*

### 📋 Lớp 4: Lập kế hoạch (Gửi Cursor Composer / v0 / Lovable)
> *"Hãy đọc các tài liệu đặc tả PRD và danh sách issue trong thư mục `@docs` này và lập kế hoạch sửa đổi (Implementation Plan) chi tiết cho [tên issue/tính năng]. Hãy liệt kê các file sẽ tạo mới, các file cần chỉnh sửa và các thay đổi logic. TUYỆT ĐỐI không viết code ngay. Chờ tôi duyệt."*

### 💾 Lớp 5: Tích hợp Local Storage lưu trữ (Gửi Cursor Composer)
> *"Hãy sửa logic lưu trữ dữ liệu trong `@App.tsx`. Chuyển đổi từ React State thông thường sang lưu dữ liệu vào Local Storage của trình duyệt, để khi người dùng nhấn F5 reload trang, toàn bộ thông tin đã nhập vẫn được giữ nguyên."*

### 🛠️ Lớp 6: Gỡ lỗi Console (Gửi Cursor Chat - Ask Mode)
> *"Trình duyệt báo lỗi màu đỏ này trong Inspect Console: [dán lỗi]. Hãy đọc file `@App.tsx` và giải thích nguyên nhân gây ra lỗi, sau đó đề xuất phương án sửa lỗi."*

---

## 🏆 3. BA NGUYÊN TẮC VÀNG ĐỂ VIBE THÀNH CÔNG

### 🌟 Nguyên tắc 1: Không bao giờ bấm "Accept All" mù quáng
AI rất giỏi phác thảo cấu trúc lớn nhưng hay mắc các lỗi chi tiết ngớ ngẩn (viết sai tên biến, sai định dạng dữ liệu). Luôn cuộn qua màn hình so sánh **Diff** của Cursor để xem các dòng chữ màu đỏ (code cũ bị xóa) và xanh lá (code mới thêm) trước khi bấm **Accept**.

### 🌟 Nguyên tắc 2: Rollback (Khôi phục) là phao cứu sinh
Khi AI đi vào vòng lặp lỗi (sửa lỗi này đẻ ra lỗi khác làm crash ứng dụng):
*   **Trong Cursor**: Vào tab **Source Control** (bên trái), di chuột vào các file bị lỗi và nhấn nút mũi tên xoay ngược (**Discard Changes**) để đưa code về trạng thái hoạt động tốt gần nhất.
*   **Trong v0 / Lovable**: Sử dụng tính năng **History / Versions** trên giao diện web để revert (khôi phục) về bản dựng chạy tốt trước đó.
*   *Tuyệt đối không cố gắng prompt sửa tiếp trên đống code đã bị hỏng.*

### 🌟 Nguyên tắc 3: Lựa chọn đúng AI Agent cho đúng việc
Không bắt một công cụ làm tất cả. Hãy nhớ bản đồ phối hợp: Kỹ năng `/to-prd` viết đặc tả ➔ Kỹ năng `/to-issues` phân rã thành các issue nhỏ dạng lát cắt dọc ➔ Excalidraw MCP vẽ phác thảo ➔ v0/Lovable dựng giao diện nhanh ➔ Cursor lập trình logic chi tiết.

---

## 📙 4. PHỤ LỤC: PROMPT NÂNG CAO CHO QUÀ TẶNG E-LEARNING (Tự học Supabase)

### 🗄️ Mẫu prompt kết nối database Supabase (Gửi Cursor Composer)
> *"Hãy đọc file `@App.tsx` và `@.env`. Hãy cài đặt thư viện `@supabase/supabase-js` thông qua terminal của Cursor. Viết logic kết nối ứng dụng với dự án Supabase dựa trên URL và Anon Key trong `.env`, sau đó chuyển đổi logic lưu dữ liệu từ Local Storage sang lưu dữ liệu lâu dài vào database Supabase."*

### 🔐 Mẫu prompt khắc phục lỗi bảo mật Supabase RLS (Gửi Cursor / Ask Mode)
> *"Khi thực hiện ghi dữ liệu, console trình duyệt báo lỗi `403 Forbidden` từ API Supabase. Hãy giải thích nguyên nhân và hướng dẫn tôi cách kiểm tra policy hoặc tắt RLS trên Supabase console."*

---

## 🤖 5. PHƯƠNG PHÁP PROMPT NÂNG CAO (Lấy cảm hứng từ cộng đồng AI toàn cầu)

### 🧐 Kỹ thuật "Grill-Me" (Lấy cảm hứng từ `mattpocock/skills`)
Trước khi bắt đầu sửa đổi một tính năng lớn hoặc phức tạp, hãy sử dụng prompt này để bắt AI đóng vai trò kỹ sư phỏng vấn ngược lại bạn nhằm làm rõ nghiệp vụ:
> *"Tôi muốn xây dựng tính năng [tên tính năng]. Hãy đóng vai trò là một Kỹ sư phần mềm cao cấp, sử dụng kỹ thuật 'Grill-me' để hỏi tôi một loạt câu hỏi nhằm làm rõ các điểm mơ hồ về mặt logic, nghiệp vụ và giao diện. Hãy hỏi từng câu một và TUYỆT ĐỐI không viết code ngay cho đến khi tôi trả lời hết các câu hỏi của bạn."*

### 🧱 Cấu trúc prompt chịu lực (Load-bearing Prompts - Lấy cảm hứng từ `nidhinjs/prompt-master`)
Tránh các prompt quá ngắn hoặc mơ hồ dẫn đến AI sinh code sai gây lãng phí token/credits. Hãy thiết kế prompt theo cấu trúc 4 phần chuẩn:
1.  **Role (Vai trò)**: *"Bạn là một chuyên gia lập trình Frontend..."*
2.  **Context (Ngữ cảnh)**: *"Tôi đang phát triển dự án React. Hãy tham chiếu file `@App.tsx` và tài liệu PRD tại `@docs/PRD.md`..."*
3.  **Objective & Constraints (Mục tiêu & Ràng buộc)**: *"Hãy tích hợp thêm tính năng lọc từ đã thuộc... Lưu ý không được làm thay đổi cấu trúc của Local Storage hiện tại..."*
4.  **Output Format (Định dạng đầu ra)**: *"Chỉ hiển thị vùng code cần thay đổi dưới dạng Diff hoặc khối code hoàn chỉnh, kèm giải thích ngắn."*


