# HƯỚNG DẪN GIẢNG DẠY (TEACHER NOTES) — VIBE CODING 101

Tài liệu này được thiết kế dành riêng cho Giảng viên (Instructor) và Trợ giảng (Mentor) để đồng hành, hướng dẫn và đánh giá học viên trong chương trình **Vibe Coding 101: Build Your First AI App** (Giáo trình 3 buổi cốt lõi kết hợp Bản đồ tự học E-learning 10 phần).

---

## 🎯 NGUYÊN TẮC GIẢNG DẠY CỐT LÕI
1.  **Không viết code hộ học viên**: Tuyệt đối không giảng giải chi tiết cú pháp lập trình (thẻ HTML, thuộc tính CSS, logic phức tạp). Hãy hướng dẫn học viên cách **diễn đạt ý tưởng thành prompt** và **cách đặt câu hỏi để AI tự viết và sửa lỗi**.
2.  **Quản lý AI Agent Squad**: Hướng dẫn học viên cách phối hợp các công cụ AI khác nhau (Kỹ năng `/to-prd` và `/to-issues` từ `mattpocock/skills`, Excalidraw MCP, v0, Lovable, Cursor). Khắc sâu tư duy: *"Chọn đúng việc cho đúng công cụ"*.
3.  **Kiểm soát AI chặt chẽ**: Dạy học viên thói quen rà soát code (Diff) trước khi Accept, luôn bắt AI lập kế hoạch trước khi thay đổi (Plan Mode).
4.  **Cứu hộ nhanh chóng**: Rèn luyện kỹ năng sử dụng Git Rollback làm phao cứu sinh khi AI sửa lỗi phát sinh vòng lặp lỗi (Fix Loop).

---

## 📅 HƯỚNG DẪN TRIỂN KHAI 3 BUỔI HỌC CỐT LÕI (2 GIỜ / BUỔI)

### 🏫 BUỔI 1: TƯ DUY VIBE CODING & LÀM CHỦ CURSOR IDE CƠ BẢN
*   **Mục tiêu buổi học**:
    *   Học viên hiểu rõ triết lý Vibe Coding và quy trình phối hợp công cụ.
    *   Viết thành công Mini PRD qua kỹ năng `/to-prd` (mattpocock/skills).
    *   Cài đặt Cursor, làm quen giao diện và phím tắt, khởi tạo thành công cấu trúc dự án.
*   **Kịch bản nói & Demo của GV**:
    *   *"Vibe Coding không phải là phó mặc hoàn toàn cho AI. Bạn chính là Kiến trúc sư thiết lập yêu cầu (PRD), còn AI là thợ xây (Executor)."*
    *   GV giới thiệu cột mốc "Vibe Coding" trở thành **Từ của năm 2025** bởi từ điển Collins Dictionary.
    *   **Demo kỹ năng /to-prd & /to-issues**: GV nhập mô tả ý tưởng thô bằng tiếng Việt và chạy lệnh `/to-prd` ➔ Agent tự động sinh và lưu file đặc tả trong thư mục `/docs/`. Tiếp theo, GV sử dụng lệnh `/to-issues` để hướng dẫn AI tự động phân rã tài liệu PRD lớn thành các nhiệm vụ độc lập dạng lát cắt dọc (Tracer Bullets), lấy ví dụ thực tiễn từ các dự án challenge của chính giảng viên (`music-app-challenge`, `quiz-app-challenge`).
    *   **Demo Cursor IDE**: Tạo một folder rỗng ➔ Tạo thư mục `/docs` chứa PRD ➔ Mở Cursor ➔ Sử dụng Composer (`Cmd + I`) nạp thư mục đặc tả và yêu cầu AI bắt đầu triển khai các file cho issue đầu tiên.
*   **Hoạt động thực hành của học viên**:
    *   Sử dụng lệnh `/to-prd` trong Cursor để sinh PRD cho dự án cá nhân (Habit Tracker, Pomodoro, LingoCard...) lưu vào `/docs/`.
    *   Sử dụng lệnh `/to-issues` phân tách PRD lớn thành danh sách các issue/task nhỏ độc lập dạng lát cắt dọc.
    *   Khởi tạo dự án trong Cursor, dùng Composer viết prompt nạp các file trong `/docs` để sinh code ban đầu theo từng issue cụ thể.
*   **🎁 Cách giao bài tập E-learning bổ trợ (Quà tặng tự học nâng cao)**:
    *   Hướng dẫn học viên truy cập E-learning, xem **Phần 1 & Phần 2**.
    *   Giao bài tập Lab bổ trợ: Thực hành tạo MVP/Biểu đồ tương tác trên **Canva Code** để hiểu tư duy logic tương tác cơ bản, và tự dựng Landing Page đẹp mắt trên v0.

---

### 🏫 BUỔI 2: QUY TRÌNH KIỂM SOÁT 4 LỚP & CỨU HỘ MÃ NGUỒN
*   **Mục tiêu buổi học**:
    *   Học viên áp dụng thành thạo quy trình kiểm soát AI: PRD ➔ Plan ➔ Context ➔ Review.
    *   Tự thiết lập và cập nhật tệp tin ngữ cảnh dài hạn `CLAUDE.md`.
    *   Lập trình hoàn thiện các tính năng tương tác của ứng dụng sử dụng bộ nhớ Client-side (In-memory State/Local Storage).
    *   Biết cách tự đọc lỗi console trình duyệt và Git Rollback khi crash app.
*   **Kịch bản nói & Demo của GV**:
    *   *"Khi AI viết code, đừng bao giờ ấn 'Accept All' mù quáng. Hãy bắt đầu bằng Plan Mode, nạp ngữ cảnh qua thẻ tag @, và rà soát từng dòng Diff đỏ/xanh."*
    *   **Demo CLAUDE.md**: GV tạo file `CLAUDE.md`, ghi rõ các quy chuẩn thiết kế, lệnh chạy dev, sơ đồ dự án và quy định đọc các tài liệu PRD từ thư mục `/docs/`. Cho học viên thấy cách AI đọc file này và viết code chuẩn chỉ hơn.
    *   **Demo Cứu hộ (Git Rollback)**: GV cố tình đưa ra prompt sai khiến app bị crash trắng trang ➔ Mở tab Source Control ➔ Click **Discard Changes** để khôi phục ngay lập tức về trạng thái chạy tốt trước đó.
*   **Hoạt động thực hành của học viên**:
    *   Thực hành Quy trình 6 lớp bảo vệ dự án: PRD (lưu trong `/docs/`) ➔ Phân rã Issue (`/to-issues`) ➔ Wireframe (Excalidraw MCP) ➔ Kế hoạch (Plan Mode) ➔ Ngữ cảnh (Context `@` tag) ➔ Kiểm duyệt (Review Diff).
    *   Tạo file `CLAUDE.md` trong dự án.
    *   Sử dụng Cursor chat/Composer hoàn thiện logic ứng dụng theo từng issue nhỏ đã phân rã (ví dụ: đếm ngược thời gian, lưu danh sách từ vựng vào Local Storage để tải lại trang không bị mất).
    *   Thực hành cố tình phá hỏng code và dùng Git Discard Changes để khôi phục nhanh.
*   **🎁 Cách giao bài tập E-learning bổ trợ (Quà tặng tự học nâng cao)**:
    *   Yêu cầu học viên học **Phần 3, 4, 5** trên E-learning.
    *   Giao bài tập Lab bổ trợ: Thực hành phác thảo sơ đồ UI trực quan bằng **Excalidraw MCP**; Dùng **Google Stitch & Studio** để thiết kế và sinh code app Duolingo clone hoặc PWA di động (AR Nutrition); Trải nghiệm các tool sáng tạo nghệ thuật **Nano Banana** (AI Storyboard, Banner Ads, Comic AI).

---

### 🏫 BUỔI 3: DEPLOY SẢN PHẨM & TÍCH HỢP SUPABASE DATABASE & AUTH
*   **Mục tiêu buổi học**:
    *   Học viên hiểu khái niệm database đám mây và kết nối thành công ứng dụng React với Supabase Database & Auth.
    *   Deploy thành công ứng dụng lên Internet để chạy trực tiếp công khai.
    *   Thuyết trình sản phẩm đầu ra, giải thích quy trình điều phối AI.
*   **Kịch bản nói & Demo của GV**:
    *   *"Hôm nay chúng ta sẽ nâng cấp sản phẩm của mình lên full-stack thực sự bằng cách kết nối với database đám mây Supabase để lưu dữ liệu vĩnh viễn và tạo chức năng đăng nhập bảo mật. Sau đó, chúng ta sẽ đưa ứng dụng lên Internet."*
    *   **Demo thiết lập Supabase (15 phút)**:
        *   GV hướng dẫn đăng ký tài khoản Supabase (supabase.com) và tạo một Project mới.
        *   Mở **SQL Editor** trong giao diện Supabase, tạo một query mới và dán đoạn **SQL Script** tạo bảng mẫu `cards` cho LingoCard (hoặc bảng tương ứng cho các dự án khác) và chạy (Run) để tự động tạo bảng & chính sách RLS:
            ```sql
            -- Tạo bảng cards cho LingoCard
            CREATE TABLE cards (
              id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
              english TEXT NOT NULL,
              vietnamese TEXT NOT NULL,
              learned BOOLEAN DEFAULT false,
              user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
              created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
            );

            -- Bật RLS và cấp quyền đọc/ghi công khai để test trên lớp
            ALTER TABLE cards ENABLE ROW LEVEL SECURITY;
            CREATE POLICY "Allow public read access" ON cards FOR SELECT USING (true);
            CREATE POLICY "Allow public write access" ON cards FOR INSERT WITH CHECK (true);
            CREATE POLICY "Allow public update access" ON cards FOR UPDATE USING (true);
            CREATE POLICY "Allow public delete access" ON cards FOR DELETE USING (true);
            ```
    *   **Demo kết nối React & Supabase qua Cursor (20 phút)**:
        *   Mở Composer (`Cmd + I`), yêu cầu AI cài đặt `@supabase/supabase-js`, tạo file `.env` chứa `VITE_SUPABASE_URL` và `VITE_SUPABASE_ANON_KEY`.
        *   Nạp file `App.tsx` và yêu cầu AI: *"Hãy đọc tài liệu PRD, kết nối ứng dụng với Supabase client và chuyển đổi logic lưu trữ từ Local Storage sang Supabase Database. Đồng thời bổ sung giao diện đăng ký/đăng nhập Auth đơn giản để quản lý thẻ từ vựng của riêng người dùng đó (lưu user_id vào database)."*
    *   **Demo Deploy (10 phút)**: Hướng dẫn publish trực tiếp từ v0/Lovable hoặc deploy lên hosting.
*   **Hoạt động thực hành của học viên (55 phút)**:
    *   Học viên tự tạo Project Supabase, chạy SQL Script để tạo bảng và mở quyền RLS.
    *   Dùng Cursor Composer tích hợp Supabase SDK, cấu hình API Keys và chuyển đổi logic lưu trữ.
    *   Tích hợp Auth đăng ký/đăng nhập và kiểm thử luồng hoạt động.
    *   Deploy ứng dụng cá nhân chạy trực tuyến công khai.
    *   Thuyết trình demo sản phẩm trước lớp, trình bày quy trình kiểm soát AI.
*   **🎁 Định hướng tự học nâng cao (E-learning Phần 6 - 10)**:
    *   Giải thích mô hình Backend và API chuyên sâu hơn.
    *   Khuyến khích học viên xem tiếp các Phần 8-10 trên E-learning để tìm hiểu sâu về RLS Policy bảo mật nâng cao, cách trỏ tên miền riêng (custom domain) để tối ưu hóa SEO và mẹo **Clone Theme** thiết kế giao diện từ ảnh chụp màn hình bất kỳ.


---

## 🛠️ PHỤ LỤC: HƯỚNG DẪN CỨU HỘ DỰ ÁN (FOR MENTORS)

### 🚨 1. Lỗi kẹt trong vòng lặp sửa lỗi (Fix Loop)
*   **Triệu chứng**: AI sửa lỗi này ra lỗi khác, học viên prompt liên tục nhiều lần vẫn crash app.
*   **Giải pháp**: Yêu cầu học viên bấm **Discard Changes** trên tab Source Control của Cursor để quay về trạng thái chạy tốt gần nhất. Chuyển sang **Ask Mode** (`Cmd + L`), cung cấp log lỗi Console đầy đủ để tìm hiểu nguyên nhân chính xác trước khi yêu cầu Agent thực thi lại.

### 🚨 2. Lỗi bảo mật Supabase RLS (Row Level Security) - Cho bài Lab E-learning nâng cao
*   **Triệu chứng**: Học viên CRUD dữ liệu Supabase báo lỗi `403 Forbidden` hoặc không ghi được dữ liệu.
*   **Giải pháp**: Hướng dẫn học viên vào Supabase Console -> Table Editor -> Chọn Table -> Tắt **RLS (Row Level Security)** hoặc thêm Policy cho phép `All / Anon users` thực hiện đọc/ghi (chỉ áp dụng cho mục đích học tập/demo).

### 🚨 3. Lỗi hết lượt dùng AI chất lượng cao (Fast Requests Limit)
*   **Triệu chứng**: Cursor báo hết lượt sử dụng model GPT-4o hoặc Claude 3.5 Sonnet tốc độ cao.
*   **Giải pháp**: Hướng dẫn học viên chuyển sang model miễn phí/tốc độ chậm hơn (Slow requests) hoặc dùng song song giao diện Claude Web UI miễn phí để lấy code copy vào dự án.
