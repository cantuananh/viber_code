# BÀI HỌC CƠ BẢN: NHẬP MÔN VIBE CODING 101

Bài học này được thiết kế đặc biệt thân thiện dành cho những người mới bắt đầu bước vào thế giới **Vibe Coding**. Bạn không cần có bất kỳ kiến thức nền tảng nào về lập trình truyền thống để tiếp thu và thực hành nội dung dưới đây.

---

## 🟩 PHẦN 1: TƯ DUY VÀ CÔNG CỤ CỐT LÕI (CORE OUTCOMES)

Để làm việc hiệu quả với AI trong vai trò người kiến tạo phần mềm, bạn cần nắm vững tư duy và quy trình làm chủ công cụ sau:

### 1. Vibe Coding & Vibe Coders
*   **Vibe Coding**: Mô hình phát triển phần mềm bằng ngôn ngữ tự nhiên, trong đó con người giữ vai trò Kiến trúc sư/Điều phối (Orchestrator/Architect) còn AI đóng vai trò người thực thi sinh mã (Executor).
*   **Vibe Coders**: Những người tự tay thiết kế và tạo dựng ứng dụng, sản phẩm số theo mong muốn nhờ sự hỗ trợ của AI mà không cần viết code thủ công.
*   **Xu hướng toàn cầu**: Thuật ngữ được đặt ra bởi **Andrej Karpathy** (Cựu Giám đốc AI Tesla & Đồng sáng lập OpenAI). Từ điển **Collins Dictionary** đã chọn "vibe coding" làm **Từ của năm 2025** nhờ sự bùng nổ của nó toàn cầu. (Báo VnExpress đưa tin: ['Vibe coding' trở thành Từ của năm 2025](https://vnexpress.net/vibe-coding-tro-thanh-tu-cua-nam-2025-4961135.html)).

### 2. PRD & User Story là gì?
Để làm việc thành công với AI Agent, bạn cần giao tiếp bằng ngôn ngữ sản phẩm rõ ràng thay vì viết code. Có 2 khái niệm cốt lõi bạn cần nắm vững:
*   **PRD (Product Requirement Document - Tài liệu Đặc tả Yêu cầu Sản phẩm)**: Là văn bản mô tả tổng quan về mục tiêu ứng dụng, danh sách các tính năng chính, giao diện phác thảo và cấu trúc dữ liệu cần lưu trữ. PRD là "bản thiết kế" dẫn đường cho AI Agent, giúp AI hiểu bối cảnh mà không đoán mò.
*   **User Story (Câu chuyện Người dùng)**: Là mô tả ngắn gọn về một tính năng dưới góc nhìn và mong muốn của người dùng cuối. Nó giúp cụ thể hóa các yêu cầu trong PRD mà không cần viết thuật toán hay cú pháp code.
    *   **Cấu trúc chuẩn**: *"Là một [vai trò], tôi muốn [hành động] để [lợi ích/giá trị]"*.
    *   *Ví dụ thực tế cho dự án LingoCard (Học từ vựng):*
        *   User Story 1: *"Là một người tự học tiếng Anh, tôi muốn lật thẻ flashcard để tôi xem nghĩa tiếng Việt của từ."*
        *   User Story 2: *"Là một người dùng, tôi muốn bấm nút 'Lưu từ mới' để thông tin từ vựng của tôi được lưu lại trình duyệt, reload trang không bị mất."*
*   **Mối liên hệ**: PRD chứa các User Stories đại diện cho nghiệp vụ ➔ Kỹ năng `/to-issues` phân rã các User Stories này thành các **Issue** nhỏ (lát cắt dọc / Tracer Bullets) để AI bắt đầu viết code cho từng phần.

### 3. Làm chủ Cursor IDE & Phím tắt
Cursor IDE là môi trường làm việc chính của chúng ta. Bạn cần nhớ các phím tắt và tính năng cốt lõi sau:
*   **Mở Chat Panel (`Cmd + L` trên macOS / `Ctrl + L` trên Windows)**: Đặt câu hỏi tìm hiểu code hoặc yêu cầu AI giải thích lỗi.
*   **Mở Composer (`Cmd + I` trên macOS / `Ctrl + I` trên Windows)**: Chế độ Agent thông minh nhất, cho phép AI tự động viết, sửa và tạo mới nhiều file cùng lúc.
*   **Quản lý ngữ cảnh (`@` tag)**: Nạp tệp tin (`@Files`), thư mục (`@Folders`), trang web tài liệu (`@Web`) hoặc code cũ làm ngữ cảnh đầu vào cho AI để tránh AI đoán mò.

### 4. Quy trình Kiểm soát 6 Lớp & Vòng lặp 5 Bước
*   **Quy trình 6 lớp**:
    1.  **PRD/Spec (Đặc tả)**: Viết đặc tả ngắn bằng tiếng Việt. Có thể lưu trữ dưới dạng một file duy nhất (`/docs/PRD.md`) hoặc chia nhỏ thành nhiều file PRD theo tính năng (ví dụ: `/docs/prd-auth.md`, `/docs/prd-cms.md`) trong thư mục `/docs` để tối ưu ngữ cảnh, tránh AI bị quá tải. Sinh tự động qua kỹ năng `/to-prd` (bộ `mattpocock/skills`).
    2.  **Phân rã Issue/Task (Task Decomposition)**: Sử dụng kỹ năng `/to-issues` (hoặc lệnh `to-issues` từ bộ `mattpocock/skills`) để tự động phân rã PRD thành các issue nhỏ dạng lát cắt dọc (Tracer Bullets / Vertical Slices) độc lập, giúp thực thi chính xác và tập trung.
    3.  **Wireframe & User Flow (Phác thảo trực quan)**: Sử dụng **Excalidraw MCP** trong Cursor để vẽ sơ đồ giao diện và luồng dữ liệu cho từng issue trước khi viết code.
    4.  **Plan (Kế hoạch)**: Bắt AI đề xuất kế hoạch sửa file nào trước khi viết code.
    5.  **Context (Ngữ cảnh)**: Cung cấp đúng tệp tin tham chiếu qua `@` tag.
    6.  **Review & Iterate (Kiểm soát)**: Rà soát màn hình so sánh Diff trước khi nhấn Accept.
*   **Vòng lặp 5 bước phát triển tính năng**:
    Ý tưởng/Phác thảo ➔ Prompt khởi tạo ➔ Trải nghiệm thử ➔ Prompt sửa lỗi/cải tiến ➔ Đánh giá & Lặp lại.

---

## 🟨 PHẦN 2: THIẾT LẬP NGỮ CẢNH & CỨU HỘ MÃ NGUỒN

### 1. Quản lý ngữ cảnh bằng `CLAUDE.md`
Tệp tin `CLAUDE.md` nằm ở thư mục gốc của dự án đóng vai trò là **bộ nhớ dài hạn** của AI. File này chứa thông tin:
*   Lệnh chạy chế độ dev và lệnh test của dự án.
*   Quy chuẩn thiết kế giao diện (như Tailwind CSS, font chữ).
*   Sơ đồ cấu trúc thư mục của ứng dụng.
*   Quy định đọc tài liệu PRD được đặt trong thư mục `/docs` (ví dụ: `/docs/PRD.md`).
Mỗi lần mở chat mới, AI sẽ đọc file này để nắm bắt thông tin dự án ngay lập tức.

### 2. Cứu hộ mã nguồn bằng Git Rollback
*   **Bẫy sửa lỗi (Fix Loop)**: Khi bạn prompt AI sửa một lỗi nhưng lại phát sinh thêm lỗi mới, app bị hỏng nặng hơn. Nếu xảy ra quá 3 lần liên tiếp, **hãy dừng lại**.
*   **Git Discard Changes**: Vào tab Source Control (bên trái Cursor), click vào biểu tượng mũi tên xoay ngược để hủy bỏ toàn bộ code lỗi do AI vừa sinh ra, đưa dự án về trạng thái hoạt động tốt gần nhất.

---

## 🟦 PHẦN 3: 10 SỰ THẬT VÀ QUY TẮC VÀNG KHI VIBE CODING

> [!IMPORTANT]
> ### 10 Quy tắc Vàng cho Vibe Coder
> 
> 1.  **AI chắc chắn sẽ sinh lỗi**: Đừng tin AI 100%. AI giỏi dựng khung lớn nhưng hay mắc các lỗi chính tả giao diện ngớ ngẩn (như viết sai chính tả `RETAIIL`, `CYBERSEURITY` trên bản đồ Agent). Hãy luôn rà soát kỹ.
> 2.  **Cấm prompt "một phát ăn ngay"**: Không bao giờ yêu cầu AI làm cả một ứng dụng khổng lồ trong một câu lệnh. Hãy chia nhỏ tính năng thành từng bước.
> 3.  **Tài liệu PRD giúp tiết kiệm 80% thời gian**: Viết rõ các tính năng và logic bằng tiếng Việt trước khi code. Bạn có thể lưu trong một file `/docs/PRD.md` hoặc chia nhỏ thành các file PRD theo tính năng (ví dụ: `/docs/prd-auth.md`) để tối ưu hóa ngữ cảnh. Sử dụng kỹ năng `/to-prd` để AI sinh PRD tự động.
> 4.  **Luôn bắt AI lập kế hoạch (Plan Mode)**: Ép AI đề xuất các file cần chỉnh sửa trước để bạn duyệt rồi mới cho phép thực thi code.
> 5.  **Kiểm duyệt kỹ màn hình so sánh Diff**: Rà soát từng dòng chữ màu đỏ (code bị xóa) và xanh lá (code thêm mới) trước khi bấm Accept.
> 6.  **Cung cấp ngữ cảnh (Context) chính xác**: Sử dụng các thẻ tag `@` trong Cursor chat để chỉ định đúng file/folder AI cần tham chiếu.
> 7.  **Lưu trữ dữ liệu có lộ trình**: Bắt đầu bằng việc lưu dữ liệu tạm thời (In-memory State / Local Storage) trên trình duyệt trước để kiểm tra logic, sau đó mới tích hợp database lâu dài.
> 8.  **Git Rollback (Discard Changes) là phao cứu sinh**: Khi AI sửa lỗi này lại đẻ ra lỗi khác và dự án bị kẹt, hãy bấm Discard Changes trong tab Source Control của Cursor để quay về trạng thái chạy tốt gần nhất.
> 9.  **Phối hợp AI Agent Squad**: Không dùng một công cụ cho mọi việc. Hãy phối hợp nhịp nhàng: Kỹ năng `/to-prd` viết yêu cầu ➔ Kỹ năng `/to-issues` phân rã thành các lát cắt dọc ➔ **Excalidraw MCP** vẽ phác thảo wireframe ➔ v0/Lovable dựng giao diện ➔ Cursor lập trình logic.
> 10. **Tư duy sản phẩm và logic quan trọng hơn cú pháp**: Bạn không cần nhớ câu lệnh code, nhưng bạn phải mô tả rõ ràng các điều kiện hoạt động của ứng dụng bằng ngôn ngữ tự nhiên.

---

## 📙 PHỤ LỤC: QUÀ TẶNG BẢN ĐỒ TỰ HỌC E-LEARNING (10 PHẦN NÂNG CAO)

Dành cho những học viên muốn nâng cao năng lực full-stack sau khóa học 3 buổi chính, bản đồ tự học e-learning của Coachio cung cấp các công cụ và kỹ năng nâng cao:

1.  **Canva Code (Phần 2)**: Trải nghiệm dựng các MVP mini và biểu đồ tương tác cực nhanh bằng Canva.
2.  **Google Stitch & Studio (Phần 3)**: Quy trình thiết kế chuyên nghiệp chia vai trò giữa Design Agent (Stitch) và Developer Agent (Studio).
3.  **Progressive Web App - PWA (Phần 3)**: Cấu hình ứng dụng cài đặt trực tiếp lên điện thoại di động cá nhân giống như ứng dụng native.
4.  **Nano Banana (Phần 4-5)**: Bộ công cụ sáng tạo nghệ thuật AI để vẽ AI Storyboard kịch bản phân cảnh, Banner Ads Studio làm quảng cáo và truyện tranh Comic AI.
5.  **Supabase Database & Auth (Phần 8-9)**: Đăng ký Supabase Cloud Database, thiết kế bảng dữ liệu, cấu hình Supabase API kết nối CMS Frontend để lưu trữ thông tin thực tế vĩnh viễn và lập trình tính năng đăng ký/đăng nhập Auth bảo mật.
6.  **Publish & Custom Domain (Phần 10)**: Publish dự án trực tuyến và cấu hình trỏ tên miền cá nhân (custom domain).
