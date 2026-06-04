# CẨM NANG HỌC VIÊN & BẢNG TRA CỨU NHANH (STUDENT HANDBOOK & CHEAT SHEET) — VIBE CODING 101

Tài liệu này được hợp nhất từ Cẩm nang học viên và Bảng tra cứu nhanh bỏ túi của CodeGym, giúp bạn từng bước làm quen với Cursor IDE, Lovable/v0 và quy trình Vibe Coding chuyên nghiệp.

---

## 📅 PHẦN 1: CHI TIẾT 3 BUỔI HỌC & HƯỚNG DẪN THỰC HÀNH LAB

```mermaid
graph TD
    B1[Buổi 1: Vibe Coding Cấp 1<br>Ý tưởng ➔ Sản phẩm thô] -->|Lab 1| L1[Áp dụng vòng lặp 5 bước<br>Build ứng dụng cá nhân đầu tay]
    B2[Buổi 2: Vibe Coding Cấp 2<br>Làm chủ Cursor & Local Storage] -->|Lab 2| L2[Cài Cursor, Giải quyết 3 tình huống<br>Build app lưu dữ liệu trình duyệt]
    B3[Buổi 3: Vibe Coding Cấp 3<br>Tư duy sản phẩm chuyên nghiệp] -->|Lab 3| L3[Áp dụng quy trình 4 lớp<br>Viết PRD, Plan Mode & CLAUDE.md]
```

### 🏫 Buổi 1 - Vibe Coding cấp 1: Từ ý tưởng đến sản phẩm đầu tiên

#### 🎯 Mục tiêu
Hiểu rõ triết lý Vibe Coding (Con người chỉ đạo ➔ AI thực thi), nắm vững vòng lặp 5 bước cốt lõi và tự xây dựng ứng dụng web cá nhân đầu tiên.

#### 📝 Hướng dẫn thực hành Lab
1.  **Chọn đề bài**: Chọn một ý tưởng sản phẩm cá nhân hữu ích (Đề xuất: *LingoCard* học từ vựng, *Habit Tracker* theo dõi thói quen, hoặc *Pomodoro* quản lý thời gian tập trung).
2.  **Mô tả tính năng (Prompt)**: Viết yêu cầu bằng tiếng Việt tự nhiên rõ ràng.
    *   *Ví dụ*: *"Hãy tạo một ứng dụng lật thẻ (flashcard) học từ vựng tiếng Anh tên là LingoCard. Có ô nhập từ mới (English và nghĩa Tiếng Việt), danh sách các thẻ từ vựng hiển thị trực quan. Khi click vào thẻ thì lật mặt để xem nghĩa."*
3.  **Thực thi (Execute)**: Dán prompt vào công cụ sinh giao diện (v0.dev hoặc Lovable.dev) và để AI tự động xây dựng sản phẩm thô.
4.  **Kiểm thử (Test)**: Chạy thử ứng dụng trên môi trường preview, nhấn thử các nút bấm xem các chức năng hoạt động đúng logic không.
5.  **Lặp & Mở rộng (Iterate)**: Nhập tiếp prompt để bổ sung tính năng hoặc điều chỉnh giao diện.
    *   *Ví dụ prompt lần 2*: *"Hãy trang trí giao diện sang trọng hơn với gam màu Sleek Dark Mode. Thêm nút 'Đã thuộc' màu xanh lá để học viên đánh dấu từ vựng."*

#### 📸 Sản phẩm nộp (Buổi 1)
*   **01 Link chạy thử (Preview)** của ứng dụng cá nhân hoạt động tương tác thô trên trình duyệt.

---

### 🏫 Buổi 2 - Vibe Coding cấp 2: Workflow chuyên nghiệp với IDE

#### 🎯 Mục tiêu
Cài đặt Cursor IDE, làm chủ các tính năng cốt lõi (Chat panel, Composer, `@` context tags, Ask vs Agent mode) và tích hợp lưu trữ dữ liệu bền vững qua Local Storage.

#### 📝 Hướng dẫn thực hành Lab
1.  **Cài đặt Cursor**: Tải và cài đặt Cursor IDE trên máy tính. Mở thư mục dự án của bạn trong Cursor.
2.  **Thực hành 3 tình huống căn bản với Cursor**:
    *   **Thêm tính năng**: Dùng Composer (`Cmd/Ctrl + I` ở chế độ Agent) yêu cầu AI thêm một tính năng nhỏ (ví dụ: nút lọc danh sách thẻ đã thuộc).
    *   **Sửa lỗi**: Mở trình duyệt web ➔ Nhấp chuột phải chọn **Inspect (Kiểm tra)** ➔ tab **Console**. Nếu có dòng chữ màu đỏ báo lỗi, copy lỗi đó dán vào Cursor Chat (`Cmd/Ctrl + L`) để hỏi AI nguyên nhân và cách khắc phục.
    *   **Giải thích code**: Bôi đen một đoạn mã nguồn, bấm `Cmd/Ctrl + L` và gõ *"Hãy giải thích hoạt động của đoạn mã này bằng tiếng Việt ngắn gọn."*
3.  **Tích hợp lưu trữ dữ liệu (Local Storage)**:
    *   Sử dụng phím `@` để nạp file code chính (ví dụ `@App.tsx`) vào ngữ cảnh.
    *   Dùng Composer (`Cmd/Ctrl + I` chế độ Agent) viết prompt: *"Hãy sửa mã nguồn để lưu trữ danh sách từ vựng vào Local Storage của trình duyệt. Đảm bảo khi người dùng tải lại trang (F5), dữ liệu đã nhập không bị mất."*
    *   Kiểm thử: F5 trang web và xác nhận dữ liệu vẫn còn nguyên vẹn.

#### 📸 Sản phẩm nộp (Buổi 2)
*   **01 Link chạy thử ứng dụng** đã tích hợp tính năng lưu Local Storage bền vững.

---

### 🏫 Buổi 3 - Vibe Coding cấp 3: Tư duy sản phẩm chuyên nghiệp

#### 🎯 Mục tiêu
Nâng cấp tư duy từ "Vibe Code tự do" lên quy trình phát triển sản phẩm chuyên nghiệp có kỷ luật bằng cách áp dụng Workflow 4 lớp (PRD ➔ Plan ➔ Context ➔ Review & Iterate).

#### 📝 Hướng dẫn thực hành Lab
1.  **Lớp 1: PRD/Spec (Viết Đặc tả ngắn)**:
    *   Tạo file `PRD.md` nằm trong thư mục `/docs/PRD.md` của dự án.
    *   Viết đặc tả ngắn gọn mô tả tính năng muốn phát triển tiếp theo (ví dụ: tính năng tính điểm tiến độ học tập).
    *   *Mẹo*: Bạn có thể sử dụng prompt mẫu thiết kế sản phẩm để AI phỏng vấn bạn và hỗ trợ viết tài liệu PRD chuyên nghiệp tại: [prompt_mau_ba.md](file:///d:/Projects/Vibe-Coding-101/docs/student/prompt_mau_ba.md).
2.  **Lớp 2: Plan (Lập kế hoạch trước khi code)**:
    *   Mở Composer (`Cmd/Ctrl + I`), chuyển sang chế độ **Plan Mode** (nếu có) hoặc prompt: *"Hãy đọc tài liệu `@docs/PRD.md` và đề xuất kế hoạch thực hiện từng bước (Step-by-step plan) để thêm tính năng tính điểm. ĐỪNG sửa code vội, hãy trả lời bằng kế hoạch chi tiết trước."*
    *   Đọc và duyệt kế hoạch của AI. Khi đã đồng ý, chuyển sang bước tiếp theo.
3.  **Lớp 3: Context (Quản lý bối cảnh dài hạn)**:
    *   Tạo file `CLAUDE.md` ở thư mục gốc của dự án.
    *   Ghi vào file các chỉ dẫn quan trọng của dự án (ví dụ: lệnh khởi chạy dự án, phong cách viết CSS, các quy tắc đặt tên biến).
4.  **Lớp 4: Review & Iterate (Đọc soát và kiểm soát phiên bản)**:
    *   Chuyển Composer sang chế độ Agent, yêu cầu AI thực thi theo kế hoạch đã duyệt.
    *   Trước khi bấm **Accept**, hãy dùng tính năng so sánh file của Cursor để đọc soát (Review) xem AI sửa những gì.
    *   Nếu AI sửa làm hỏng ứng dụng hoặc đi lệch hướng quá 3 lần (Fix Loop), hãy dừng lại và bấm **Discard Changes** ở tab Source Control để rollback mã nguồn về trạng thái chạy tốt gần nhất.

#### 📸 Sản phẩm nộp (Buổi 3)
*   **01 Hồ sơ dự án (Project Portfolio)** hoàn chỉnh gồm: liên kết mã nguồn sạch, file `/docs/PRD.md`, file `CLAUDE.md` và lịch sử Git an toàn.

---

## 🚨 PHẦN 2: PHAO CỨU HỘ — THOÁT KHỎI VÒNG LẶP SỬA LỖI (FIX LOOP) CỦA AI

Khi prompt AI sửa lỗi mà ứng dụng phát sinh thêm lỗi mới hoặc giao diện bị hỏng nặng hơn:

1.  **DỪNG LẠI NGAY LẬP TỨC** nếu AI sửa lỗi không thành công sau **3 lần thử**.
2.  **Git Rollback (Discard Changes)**:
    *   Mở tab **Source Control** (biểu tượng nhánh cây ở lề bên trái của Cursor).
    *   Xem danh sách các file bị chỉnh sửa. Di chuột vào file bị sửa hỏng, click biểu tượng mũi tên xoay ngược (**Discard Changes**).
    *   Xác nhận khôi phục file. Trình duyệt của bạn sẽ hoạt động tốt trở lại như lúc chưa bị hỏng.
3.  **Điều chỉnh bối cảnh**: Xem lại tài liệu PRD hoặc tệp `CLAUDE.md`, nạp thêm file ngữ cảnh chuẩn xác hơn bằng tag `@` trước khi thử prompt lại một lần nữa.

---

## ⌨️ PHẦN 3: PHỤ LỤC TRA CỨU NHANH (STUDENT CHEAT SHEET)

### 1. Bảng phím tắt Cursor IDE cốt lõi
| Thao tác | Phím tắt macOS | Phím tắt Windows/Linux | Tác dụng | Chế độ khuyên dùng |
| :--- | :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Cmd + L` | `Ctrl + L` | Khung chat với AI bên phải để hỏi đáp hoặc viết code. | **Ask Mode** (Hỏi đáp, giải thích) |
| **Sửa code tại dòng** | `Cmd + K` | `Ctrl + K` | Bôi đen đoạn code cần sửa và yêu cầu AI sửa trực tiếp tại chỗ. | Sửa lỗi nhỏ / Thêm chú thích |
| **Mở Composer** | `Cmd + I` | `Ctrl + I` | Khung Agent Mode thông minh sửa đổi đồng loạt nhiều file. | **Agent Mode** (Thực thi) |
| **Nạp Context (Ngữ cảnh)** | Gõ `@` trong chat | Gõ `@` trong chat | Tag nhanh tệp tin (`@Files`), thư mục (`@Folders`), trang web (`@Web`). | Tất cả các chế độ |
| **Mở File nhanh** | `Cmd + P` | `Ctrl + P` | Tìm kiếm và mở nhanh các file trong dự án bằng cách gõ tên. | Tiết kiệm thời gian tìm file |
| **Đọc lỗi Console** | `Cmd + Option + I` | `Ctrl + Shift + I` | Mở tab Inspect F12 của Chrome, chọn tab **Console** xem lỗi đỏ. | Chẩn đoán lỗi trình duyệt |

### 2. Các mẫu prompt phù hợp cho từng buổi học

#### Buổi 1: Vòng lặp 5 bước
*   **Prompt sinh giao diện thô ban đầu (Lovable / v0)**:
    > *"Hãy tạo một ứng dụng lật thẻ (flashcard) học từ vựng tiếng Anh tên là LingoCard. Giao diện tối giản, hiển thị danh sách các từ vựng đã thêm. Có một form nhập từ mới gồm ô Tiếng Anh và nghĩa Tiếng Việt. Khi click vào một thẻ thì lật thẻ để xem nghĩa."*
*   **Prompt lặp cải tiến giao diện & tính năng**:
    > *"Hãy bổ sung nút 'Đã thuộc' màu xanh lá vào dưới mỗi thẻ từ vựng. Khi người dùng click nút này, hãy đánh dấu thẻ từ vựng đó là đã thuộc và ẩn khỏi danh sách học tập mặc định."*

#### Buổi 2: Cursor IDE & Local Storage
*   **Prompt yêu cầu giải thích mã nguồn**:
    > *(Bôi đen đoạn code cần giải thích)* bấm `Cmd/Ctrl + L` và nhập:
    > *"Hãy giải thích hoạt động của đoạn mã này bằng tiếng Việt ngắn gọn, dễ hiểu cho người mới."*
*   **Prompt sửa lỗi từ Chrome Console**:
    > *(Copy dòng chữ báo lỗi màu đỏ từ Chrome Inspect Console)* bấm `Cmd/Ctrl + L` và nhập:
    > *"Trình duyệt báo lỗi này: [dán lỗi]. Hãy đọc file `@App.tsx` và đề xuất phương án sửa lỗi."*
*   **Prompt cấu hình lưu dữ liệu Local Storage (Composer)**:
    > *"Hãy sửa logic lưu trữ dữ liệu trong `@App.tsx`. Chuyển đổi toàn bộ việc lưu trữ danh sách từ vựng từ bộ nhớ React State thông thường sang lưu dữ liệu vào Local Storage của trình duyệt. Đảm bảo khi người dùng F5 reload lại trang, dữ liệu đã thêm không bị mất."*

#### Buổi 3: Workflow 4 lớp chuyên nghiệp
*   **Prompt yêu cầu AI lập kế hoạch trước khi code (Plan Mode)**:
    > *"Hãy đọc tài liệu `@docs/PRD.md` mô tả tính năng bộ lọc từ vựng theo chữ cái. Đề xuất kế hoạch triển khai từng bước (Implementation Plan). Hãy chỉ rõ các tệp cần tạo mới hoặc sửa đổi. ĐỪNG sinh code ngay lập tức, hãy đợi tôi phê duyệt kế hoạch."*
*   **Prompt thiết lập bộ nhớ dài hạn (CLAUDE.md)**:
    > *"Hãy đọc cấu trúc thư mục hiện tại của dự án này và viết tệp cấu hình `@CLAUDE.md` ở thư mục gốc. Ghi rõ các lệnh khởi chạy dự án (`npm run dev`), quy chuẩn CSS/Styling đang dùng, và cấu trúc thư mục chính để hướng dẫn các AI Agent sau này đọc hiểu nhanh."*

### 3. Ba nguyên tắc vàng để Vibe Code thành công
1.  **Không bao giờ bấm "Accept All" mù quáng**: AI rất giỏi phác thảo cấu trúc lớn nhưng hay mắc các lỗi chi tiết ngớ ngẩn (sai tên biến, sai cấu trúc imports). Luôn cuộn qua màn hình so sánh **Diff** của Cursor để xem các dòng chữ màu đỏ (code cũ bị xóa) và xanh lá (code mới thêm) trước khi bấm **Accept**.
2.  **Rollback (Khôi phục) là phao cứu sinh**: Khi AI đi vào vòng lặp lỗi (sửa lỗi này đẻ ra lỗi khác làm crash ứng dụng): **DỪNG LẠI NGAY LẬP TỨC** nếu đã thử 3 lần không thành công. Hãy bấm Discard Changes ở tab Source Control để khôi phục. *Tuyệt đối không cố gắng prompt sửa tiếp trên đống code đã bị hỏng.*
3.  **Lập kế hoạch trước khi viết code**: Để AI lập kế hoạch (Plan) trước khi bắt tay vào sửa code. Việc rà soát kế hoạch của AI giúp loại bỏ 80% lỗi lạc hướng và sửa nhầm file của AI Agent.

### 4. Phương pháp prompt nâng cao cho học viên
*   **Kỹ thuật phỏng vấn ngược "Grill-Me"**:
    > *"Tôi muốn xây dựng tính năng [tên tính năng]. Hãy đóng vai trò là một Kỹ sư phần mềm cao cấp, sử dụng kỹ thuật 'Grill-me' để hỏi tôi một loạt câu hỏi nhằm làm rõ các điểm mơ hồ về mặt logic, nghiệp vụ và giao diện. Hãy hỏi từng câu một và TUYỆT ĐỐI không viết code ngay cho đến khi tôi trả lời hết các câu hỏi của bạn."*
*   **Cấu trúc prompt chịu lực (Load-bearing Prompts)**:
    1.  **Role (Vai trò)**: *"Bạn là chuyên gia lập trình Frontend..."*
    2.  **Context (Ngữ cảnh)**: *"Tôi đang phát triển dự án React. Hãy tham chiếu file `@App.tsx` và tài liệu PRD tại `@docs/PRD.md`..."*
    3.  **Objective & Constraints (Mục tiêu & Ràng buộc)**: *"Hãy tích hợp thêm tính năng lọc từ đã thuộc. Lưu ý không được làm thay đổi cấu trúc của Local Storage hiện tại..."*
    4.  **Output Format (Định dạng đầu ra)**: *"Chỉ hiển thị vùng code cần thay đổi dưới dạng Diff hoặc khối code hoàn chỉnh, kèm giải thích ngắn."*

---

## 🌐 PHẦN 4: TÀI NGUYÊN THAM KHẢO TOÀN CẦU
Hãy tìm hiểu sâu hơn các phương pháp Vibe Coding chuẩn quốc tế tại các kho lưu trữ sau:
*   **[Datawhale Easy-Vibe](https://github.com/datawhalechina/easy-vibe)**: Giáo trình Vibe Coding mã nguồn mở lớn nhất thế giới để tự học nâng cao.
*   **[Matt Pocock Skills](https://github.com/mattpocock/skills)**: Thư viện các kỹ năng điều phối Agent chuyên nghiệp giúp nâng cấp quy trình lập trình.
*   **[OpenSpec](https://openspec.dev/)**: Bộ hướng dẫn thiết kế đặc tả chuẩn cho phát triển ứng dụng bằng AI.
