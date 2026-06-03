# CẨM NANG HỌC VIÊN (STUDENT HANDBOOK) — VIBE CODING 101

Chào mừng bạn đến với khóa học **Vibe Coding 101: Build Your First AI App**! Cuốn cẩm nang này là tài liệu hướng dẫn học tập và thực hành, giúp bạn từng bước làm chủ bộ công cụ kiến tạo sản phẩm bằng trí tuệ nhân tạo (AI Agent Squad) để tự tin biến mọi ý tưởng sáng tạo thành ứng dụng thực tế.

---

## ⚡ BẢNG TRA CỨU CÔNG CỤ (VIBE CODING TOOLKIT CHEAT SHEET)

Hãy bookmark trang này để tra cứu nhanh các công cụ và tổ hợp phím tắt cốt lõi:

### 1. Phím tắt Cursor IDE
| Thao tác | Phím tắt Windows | Phím tắt macOS | Vai trò chính |
| :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Ctrl + L` | `Cmd + L` | Hỏi đáp (Ask) hoặc yêu cầu Agent thực thi viết code. |
| **Sửa code tại chỗ** | `Ctrl + K` | `Cmd + K` | Bôi đen dòng code và yêu cầu AI chỉnh sửa nhanh. |
| **Mở Composer** | `Ctrl + I` | `Cmd + I` | Chế độ Agent đa file, tự động sửa đổi nhiều tệp tin. |
| **Thêm Ngữ cảnh** | Nhập `@` trong chat | Nhập `@` trong chat | Nạp tệp tin (`@Files`), thư mục (`@Folders`), trang web (`@Web`). |
| **Chấp nhận / Từ chối** | Click `Accept` / `Reject` | Click `Accept` / `Reject` | Phê duyệt hoặc từ chối code do AI chỉnh sửa. |
| **Git Rollback** | Bấm `Discard Changes` | Bấm `Discard Changes` | Trả file về trạng thái chạy tốt gần nhất (ở tab Source Control). |

### 2. Bản đồ AI Agent Squad (Công cụ nào cho việc gì?)
*   **Kỹ năng `to-prd` (mattpocock/skills)**: Trợ lý sinh tài liệu đặc tả yêu cầu sản phẩm (PRD) tự động bằng lệnh `/to-prd` — lưu trữ tại thư mục `/docs/` dưới dạng file đơn (`/docs/PRD.md`) hoặc chia tách theo tính năng (ví dụ: `/docs/prd-auth.md`).
*   **Kỹ năng `to-issues` (mattpocock/skills)**: Trợ lý phân rã các PRD lớn thành danh sách các issue độc lập, dạng lát cắt dọc (Tracer Bullets) bằng lệnh `/to-issues` để dễ dàng phát triển và kiểm thử.
*   **Excalidraw MCP**: Trợ lý vẽ phác thảo giao diện (Wireframe) và sơ đồ luồng đi (User Flow) trực quan cho từng issue trong Cursor (Quà tặng E-learning).
*   **v0.dev / Lovable.dev**: Sinh nhanh giao diện trang đích (Landing Page) & ứng dụng web cực đẹp từ prompt.
*   **Canva Code**: Tạo nhanh sản phẩm mini (MVP) và biểu đồ báo cáo từ kéo thả kết hợp prompt (Quà tặng E-learning).
*   **Google Stitch**: Công cụ thiết kế layout và giao diện (Wireframe/Mockup) (Quà tặng E-learning).
*   **Google Studio**: Chuyển giao diện từ Stitch thành mã nguồn HTML/JS chạy được (Quà tặng E-learning).
*   **Nano Banana**: Tạo kịch bản hình ảnh (AI StoryBoard), ảnh quảng cáo (Banner Ads) và truyện tranh (Comic AI) (Quà tặng E-learning).
*   **Supabase**: Backend đám mây cung cấp Database (lưu trữ thông tin) và Auth (Đăng ký/Đăng nhập) không cần code thủ công (Quà tặng E-learning).

---

## 📅 CHI TIẾT 3 BUỔI HỌC CỐT LÕI & KHÓA TẶNG TỰ HỌC E-LEARNING

```mermaid
graph TD
    B1[Buổi 1: Tư duy, PRD, Issue & Cursor] -->|Thực hành Lab| L1[Khởi tạo ứng dụng & Phân rã issue]
    B1 -->|E-learning bổ trợ| EL12[Phần 1 - 2: Canva Code & Landing Page]
    
    B2[Buổi 2: Quy trình 6 lớp & Sửa lỗi] -->|Thực hành Lab| L2[Cấu hình CLAUDE.md & Hoàn thiện logic]
    B2 -->|E-learning bổ trợ| EL35[Phần 3 - 5: Google Stitch, PWA, Nano Banana]
    
    B3[Buổi 3: Deploy & Clone Theme] -->|Thực hành Lab| L3[Deploy online & Thuyết trình]
    B3 -->|E-learning bổ trợ| EL610[Phần 6 - 10: Supabase Database, Auth, Custom Domain]
```

### 🏫 BUỔI 1: TƯ DUY VIBE CODING & LÀM CHỦ CURSOR IDE CƠ BẢN
*   **Kiến thức học trên lớp**:
    *   Hiểu triết lý Vibe Coding: Con người làm Kiến trúc sư chỉ đạo, AI làm Thợ xây thực thi. Tránh bẫy gửi prompt khổng lồ "một phát ăn ngay".
    *   Khái niệm **PRD** (bản thiết kế sản phẩm) và **User Story** (góc nhìn người dùng: *"Là một... tôi muốn... để..."*) làm cầu nối giao tiếp với AI Agent.
    *   Quy trình viết đặc tả sản phẩm ngắn (Mini PRD) bằng kỹ năng `/to-prd` (**mattpocock/skills**) để AI hiểu rõ bối cảnh dự án, và quy tắc lưu trữ trong thư mục `/docs/` (có thể lưu file đơn `/docs/PRD.md` hoặc chia nhỏ theo tính năng).
    *   Kỹ năng phân rã PRD thành các issue nhỏ (Tracer Bullets) bằng kỹ năng `/to-issues` để AI Agent thực thi từng bước chuẩn xác.
    *   Thiết lập và làm quen giao diện Cursor IDE: Phân biệt Chat Panel (`Cmd + L`) và Composer (`Cmd + I`).
*   **Thực hành Lab**:
    *   Sử dụng lệnh `/to-prd` trong Cursor Chat để viết tài liệu PRD giới thiệu ý tưởng ứng dụng cá nhân và lưu vào thư mục `/docs/` của dự án.
    *   Sử dụng lệnh `/to-issues` trong Cursor Chat để tự động phân rã PRD thành các issue nhỏ độc lập.
    *   Khởi tạo cấu trúc mã nguồn ban đầu của ứng dụng trong Cursor bằng cách nạp các file trong `/docs` và sử dụng Composer.
*   **🎁 Quà tặng tự học bổ trợ (E-learning):**
    *   *Phần 1: Tư duy, Tổng quan & Case Study (Bài 1 - 9)*: Xem chi tiết cách AI thay đổi quy trình phát triển phần mềm và các case study thực tế.
    *   *Phần 2: Từ No-Code đến Vibe Coding (Bài 10 - 20)*: Thực hành các Lab tạo MVP và biểu đồ tương tác trên **Canva Code**, viết PRD nâng cao và khởi tạo Landing Page trên v0/Lovable.

---

### 🏫 BUỔI 2: QUY TRÌNH KIỂM SOÁT 6 LỚP & CỨU HỘ MÃ NGUỒN
*   **Kiến thức học trên lớp**:
    *   Thực hành Quy trình 6 lớp bảo vệ dự án: PRD (lưu trong `/docs/`) ➔ Phân rã Issue (`/to-issues`) ➔ Wireframe (Excalidraw MCP) ➔ Kế hoạch (Plan Mode) ➔ Ngữ cảnh (Context `@` tag) ➔ Kiểm duyệt (Review Diff).
    *   Cách tạo và duy trì tệp tin bộ nhớ dài hạn **`CLAUDE.md`** để hướng dẫn AI tuân thủ đúng quy chuẩn viết code của dự án.
    *   Kỹ năng đọc lỗi console trình duyệt và diễn đạt mô tả lỗi bằng tiếng Việt để AI tự động sửa lỗi.
    *   Kỹ năng cứu hộ dự án: Cách sử dụng **Git Rollback (Discard Changes)** để đưa dự án về trạng thái ổn định khi bị kẹt trong vòng lặp sửa lỗi (Fix Loop).
*   **Thực hành Lab**:
    *   Xây dựng tệp tin `CLAUDE.md` cho dự án của mình.
    *   Từng bước prompt Cursor xây dựng các tính năng tương tác chính của app, lưu trữ dữ liệu tạm thời (In-memory React State hoặc Local Storage để dữ liệu không bị mất khi F5 reload trang).
    *   Thực hành cố tình phá hỏng code và dùng Git Discard Changes để khôi phục nhanh.
*   **🎁 Quà tặng tự học bổ trợ (E-learning):**
    *   *Phần 3: UX/UI đến Code thực tế (Bài 21 - 27)*: Thực hành phác thảo wireframe trực quan bằng **Excalidraw MCP** và **Google Stitch**, sinh code bằng **Google Studio**, thiết kế ứng dụng PWA di động (AR Nutrition) để cài đặt lên điện thoại.
    *   *Phần 4-5: Tạo tool AI với Nano Banana (Bài 28 - 32)*: Thực hành tạo kịch bản hình ảnh AI Storyboard, Banner quảng cáo và vẽ truyện tranh bằng Comic AI để làm marketing sản phẩm.

---

### 🏫 BUỔI 3: DEPLOY SẢN PHẨM & TÍCH HỢP SUPABASE DATABASE & AUTH
*   **Kiến thức học trên lớp**:
    *   Cách tạo Project Supabase, cấu hình Database đám mây bằng SQL Script và thiết lập quyền RLS công khai cho học tập.
    *   Quy trình cài đặt SDK Supabase, nạp API Keys qua `.env` và sử dụng Cursor Composer kết nối React.
    *   Tích hợp tính năng Đăng ký/Đăng nhập bảo mật qua Supabase Auth.
    *   Quy trình publish/deploy dự án trực tuyến lên Internet.
*   **Thực hành Lab**:
    *   Tạo project Supabase, dán SQL Script mẫu tạo bảng `cards` cho LingoCard và cấp quyền đọc/ghi công khai.
    *   Dùng Cursor Composer tích hợp Supabase vào code React của LingoCard (thay thế Local Storage và thêm Auth).
    *   Deploy ứng dụng cá nhân chạy trực tuyến công khai.
*   **💡 Hướng dẫn chi tiết từng bước kết nối Supabase cho LingoCard**:
    1.  **Chạy SQL Script tạo bảng & mở RLS**: Vào Supabase -> SQL Editor -> New Query. Copy và Paste đoạn code sau rồi bấm Run:
        ```sql
        CREATE TABLE cards (
          id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
          english TEXT NOT NULL,
          vietnamese TEXT NOT NULL,
          learned BOOLEAN DEFAULT false,
          user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
        );

        -- Bật RLS và cấp quyền CRUD công khai phục vụ test trên lớp
        ALTER TABLE cards ENABLE ROW LEVEL SECURITY;
        CREATE POLICY "Allow public read access" ON cards FOR SELECT USING (true);
        CREATE POLICY "Allow public write access" ON cards FOR INSERT WITH CHECK (true);
        CREATE POLICY "Allow public update access" ON cards FOR UPDATE USING (true);
        CREATE POLICY "Allow public delete access" ON cards FOR DELETE USING (true);
        ```
    2.  **Cài đặt Supabase SDK**: Gõ lệnh vào terminal của Cursor: `npm install @supabase/supabase-js`
    3.  **Cấu hình API Keys**: Tạo file `.env` ở thư mục gốc của dự án:
        ```env
        VITE_SUPABASE_URL=your_supabase_project_url
        VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
        ```
    4.  **Prompt kết nối trong Cursor Composer (`Cmd+I`)**:
        > *"Hãy đọc PRD, file `.env` và `@App.tsx`. Viết logic kết nối ứng dụng với database Supabase. Chuyển đổi toàn bộ việc lưu trữ dữ liệu từ Local Storage sang database Supabase (CRUD bảng cards). Bổ sung giao diện và logic đăng ký, đăng nhập đơn giản bằng Supabase Auth để người dùng nào đăng nhập thì chỉ xem và quản lý được thẻ từ vựng của riêng mình (lưu kèm user_id)."*
*   **🎁 Quà tặng tự học bổ trợ (E-learning):**
    *   *Phần 6: Nhập môn các khái niệm lập trình (Bài 33 - 35)*: Hiểu bản chất Frontend, Backend và API qua hình ảnh ẩn dụ "Nhà hàng".
    *   *Phần 7: Tạo CMS lưu dữ liệu Frontend (Bài 36 - 39)*: Xây dựng trang admin CMS để chỉnh sửa nội dung trang đích.
    *   *Phần 8-9: Tích hợp Database Supabase & Auth nâng cao (Bài 40 - 45)*: Tự cấu hình phân quyền dữ liệu chi tiết bảo mật cao sử dụng RLS Policies nâng cao.
    *   *Phần 10: Publish, custom tên riêng & custom domain (Bài 46 - 47)*: Mẹo nhân bản layout thiết kế từ ảnh chụp màn hình bất kỳ (Clone Theme) và trỏ tên miền cá nhân.

---

## 🚨 QUY TRÌNH XỬ LÝ LỖI & THOÁT FIX LOOP

Trong quá trình Vibe Code, khi gặp lỗi ứng dụng bị hỏng hoặc nút bấm không hoạt động:

1.  **Đọc lỗi Console**:
    *   Nhấp chuột phải vào trang web -> Chọn **Inspect** (Kiểm tra) -> Chọn tab **Console**.
    *   Tìm kiếm các dòng chữ màu đỏ. Copy toàn bộ lỗi đó.
    *   Dán lỗi vào Cursor chat và hỏi ở chế độ **Ask Mode**: *"Trình duyệt báo lỗi này: [dán lỗi]. Hãy giải thích nguyên nhân."*
2.  **Tránh Bẫy Sửa Lỗi (Fix Loop)**:
    *   Nếu bạn prompt AI sửa lỗi 3 lần liên tục mà phát sinh thêm lỗi mới hoặc app vẫn hỏng: **DỪNG LẠI NGAY LẬP TỨC**.
3.  **Thực hiện Git Rollback**:
    *   Vào tab **Source Control** (bên trái Cursor).
    *   Di chuột vào file bị sửa hỏng, chọn biểu tượng mũi tên xoay ngược (**Discard Changes**).
    *   Xác nhận đồng ý. Dự án của bạn sẽ quay trở lại trạng thái hoạt động tốt gần nhất. Sau đó, cập nhật lại PRD trong thư mục `/docs` hoặc điều chỉnh prompt rõ ràng hơn để thử lại.

---

## 🌐 5. CÁC TÀI NGUYÊN THAM KHẢO & CỘNG ĐỒNG TOÀN CẦU

Để tiếp tục nâng cao kỹ năng Vibe Coding và nghiên cứu sâu hơn sau khóa học, bạn được khuyến khích tìm hiểu các dự án mã nguồn mở uy tín sau:
*   **[Datawhale Easy-Vibe](https://github.com/datawhalechina/easy-vibe)**: Cộng đồng học tập Vibe Coding mã nguồn mở lớn nhất với lộ trình chi tiết từ cơ bản đến nâng cao. Đây là nguồn tài liệu tham khảo tuyệt vời để bạn mở rộng kiến thức.
*   **[Matt Pocock Skills](https://github.com/mattpocock/skills)**: Thư viện các kỹ năng điều phối (Agent Skills) chuyên nghiệp như TDD, Grill-me, Handoff để nâng cấp từ "vibe coding" thông thường lên lập trình có kỷ luật kỹ thuật (Disciplined AI Coding).
*   **[HKUDS DeepTutor](https://github.com/HKUDS/DeepTutor)**: Dự án nghiên cứu ứng dụng AI Agent thông minh trong giáo dục cá nhân hóa của Đại học Hồng Kông (HKU) — một ý tưởng tuyệt vời nếu bạn muốn xây dựng các ứng dụng học tập/thi cử cá nhân.
*   **[OpenSpec](https://openspec.dev/)** & **[GitHub Spec-kit](https://github.com/github/spec-kit)**: Các khung tài liệu tiêu chuẩn cho phương pháp phát triển đặc tả (Spec-Driven Development) giúp định hướng AI viết code chuẩn chỉ hơn.
