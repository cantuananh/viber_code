# HƯỚNG DẪN GIẢNG DẠY (TEACHER NOTES) — VIBE CODING 101

Tài liệu này được thiết kế dành riêng cho Giảng viên (Instructor) để đứng lớp giảng dạy khóa học **Vibe Coding 101** (3 buổi, mỗi buổi 2 giờ, hình thức Online).

> [!IMPORTANT]
> **NGUYÊN TẮC GIẢNG DẠY CỐT LÕI**:
> * **Không dạy cú pháp lập trình**: Tuyệt đối không giải thích chi tiết về thẻ HTML, thuộc tính CSS hay cú pháp JavaScript. Tập trung giải thích **Tư duy và Quy trình điều phối AI**.
> * **Thực chiến & Trực quan**: Mọi khái niệm đều phải đi kèm demo trực tiếp.
> * **Không hứa hẹn quá mức**: Học viên tự làm được ứng dụng cá nhân hữu ích sau 3 buổi, nhưng không trở thành lập trình viên chuyên nghiệp ngay lập tức.

---

## 🟩 BUỔI 1: TỪ Ý TƯỞNG ĐẾN SẢN PHẨM ĐẦU TIÊN

### ⏱️ Phân bổ thời gian (120 phút)
* **00:00 - 00:20 (20')**: Bạn đang làm sai điều gì? (Phân tích các hiểu lầm và lỗi phổ biến).
* **00:20 - 00:40 (20')**: Định nghĩa Vibe Coding (Người sáng lập Andrej Karpathy, Từ của năm 2025) & Vòng lặp 5 bước.
* **00:40 - 01:10 (30')**: **Demo trực tiếp**: Build ứng dụng Pomodoro Timer bằng AI.
* **01:10 - 01:40 (30')**: Thực hành: Học viên tự build ứng dụng cá nhân đầu tiên.
* **01:40 - 01:55 (15')**: Trình bày nhanh, giải đáp thắc mắc và góp ý cải tiến.
* **01:55 - 02:00 (05')**: Giao bài tự luyện trong tuần.

---

### 🎙️ Hướng dẫn Lý thuyết: Nguồn gốc Vibe Coding & Collins Word of the Year 2025
*Giảng viên giới thiệu bối cảnh ra đời và xu hướng toàn cầu của Vibe Coding nhằm khẳng định tính thực tế và chuyên nghiệp.*
* **Nguồn gốc thuật ngữ**: 
  - Người khai sinh: **Andrej Karpathy** (Cựu Giám đốc AI của Tesla, kỹ sư đồng sáng lập OpenAI).
  - Khái niệm: Mô tả trạng thái con người chỉ cần "vibe" (nêu ý tưởng bằng ngôn ngữ tự nhiên) còn AI tự tay viết code thực thi.
* **Sự kiện nổi bật (Từ của năm 2025)**:
  - Từ điển tiếng Anh danh tiếng **Collins Dictionary** (ra đời 1824) đã chính thức chọn **"Vibe Coding"** làm **Từ của năm 2025** (Collins Word of the Year 2025).
  - Dẫn chứng báo chí: [Báo VnExpress đưa tin](https://vnexpress.net/vibe-coding-tro-thanh-tu-cua-nam-2025-4961135.html) về sự kiện này ngày 6/11/2025.
  - Trích dẫn quan trọng của Alex Beecroft (CEO Collins): *"Việc chọn vibe coding phản ánh cách ngôn ngữ phát triển cùng công nghệ... cho thấy ngôn ngữ tự nhiên đang thay đổi căn bản cách chúng ta tương tác với máy tính."*
* **Mẹo giảng dạy**: Giảng viên có thể mở trực tiếp bài viết của VnExpress hoặc slide 3b để tạo bầu không khí học tập hào hứng, giúp học viên tin tưởng vào lộ trình khóa học.

---

### 🎙️ Kịch bản Demo Buổi 1: Xây dựng Pomodoro Timer
*Giảng viên sử dụng Claude (Web UI) hoặc ChatGPT miễn phí để demo việc tạo một ứng dụng Pomodoro Timer chạy trực tiếp trên trình duyệt chỉ bằng 1 file HTML duy nhất.*

#### Bước 1: Prompt tạo bản dựng đầu tiên (Vòng lặp bước 1 & 2)
* **Hành động của GV**: Chuẩn bị một thư mục trống trên máy tính. Mở trình duyệt vào trang Claude.ai.
* **Prompt GV gửi cho AI**:
  > *"Tôi muốn làm một ứng dụng Pomodoro Timer chạy trên trình duyệt web. Ứng dụng này chỉ dùng một file HTML duy nhất chứa giao diện và logic. Yêu cầu: Có giao diện hiện đại tối giản (dark mode), một đồng hồ đếm ngược từ 25 phút, nút Start/Pause và Reset. Hãy viết toàn bộ code trong một khối duy nhất để tôi dễ copy."*
* **Hành động sau đó**: Tải phản hồi của AI về, lưu thành file `index.html`. Mở trực tiếp file này bằng trình duyệt để học viên thấy ứng dụng hoạt động ngay lập tức.

#### Bước 2: Tạo lỗi cố ý và hướng dẫn sửa lỗi (Vòng lặp bước 3 & 4)
* **Mục tiêu**: Cho học viên thấy AI không hoàn hảo và dạy cách phản hồi để AI sửa lỗi.
* **Hành động của GV**: Bấm nút Start, sau đó mở Console của trình duyệt hoặc chỉ ra một lỗi logic do GV tự tạo ra bằng cách prompt tiếp:
  > *"Tôi muốn khi đồng hồ đếm ngược hết giờ (về 00:00), nó phải tự động phát âm thanh thông báo beep beep và chuyển sang thời gian nghỉ 5 phút. Hãy cập nhật file HTML của tôi."*
* **Tình huống mô phỏng**: AI viết code phát âm thanh nhưng đường link file âm thanh bị lỗi (hoặc trình duyệt chặn tự động phát âm thanh). Giao diện hiển thị lỗi trên console trình duyệt.
* **Cách GV điều hướng AI sửa lỗi**: 
  * GV không tự sửa code. GV copy lỗi trong console hoặc mô tả lỗi cho AI:
    > *"Âm thanh không phát được vì trình duyệt chặn phát âm thanh tự động khi chưa có tương tác từ người dùng. Hãy sửa lại logic: Hiển thị thêm một nút 'Bật âm thanh' hoặc sử dụng Web Audio API tích hợp sẵn trong trình duyệt để tạo tiếng bíp mà không cần file âm thanh ngoài."*
  * Copy code mới của AI đè lên file cũ $\rightarrow$ Reload trang $\rightarrow$ Kiểm chứng lỗi đã được sửa.

---

## 🟨 BUỔI 2: WORKFLOW CHUYÊN NGHIỆP VỚI IDE

### ⏱️ Phân bổ thời gian (120 phút)
* **00:00 - 00:20 (20')**: Bản đồ Vibe Coding & 15 lĩnh vực ứng dụng của AI Agent trong thực tế (Awesome AI Agent Use Cases).
* **00:20 - 00:50 (30')**: **Demo trực tiếp**: Sử dụng Cursor để phát triển ứng dụng Habit Tracker (Theo dõi thói quen).
* **00:50 - 01:10 (20')**: Thực hành Phần 1: Cài đặt Cursor, thêm tính năng nhỏ và sửa lỗi.
* **01:10 - 01:40 (30')**: Thực hành Phần 2: Build công cụ quản lý thói quen lưu dữ liệu tạm thời (In-memory State).
* **01:40 - 01:55 (15')**: Review sản phẩm, sửa lỗi trực tiếp cùng AI.
* **01:55 - 02:00 (05')**: Giao bài tự luyện mở rộng tính năng.

---

### 🎙️ Hướng dẫn giới thiệu Bản đồ ứng dụng AI Agent (Slide 14b)
* Giảng viên nhấn mạnh: AI Agent không chỉ dừng lại ở các đồ án môn học cá nhân. Nó đang được triển khai mạnh mẽ ở 15 lĩnh vực công nghiệp thực tế: Healthcare, Customer Service, Retail, Transportation, Finance, Education, Manufacturing, Energy, Entertainment, Legal, Hospitality, Agriculture, Cybersecurity, Gaming, Supply Chain.
* **Mẹo giảng dạy**: Kết nối trực tiếp 5 dự án thực hành của học viên với các lĩnh vực này:
  - Học từ vựng (LingoCard) $\rightarrow$ Lĩnh vực **Education**.
  - Đồng hồ Pomodoro $\rightarrow$ Lĩnh vực **Supply Chain / Productivity**.
  - Chia tiền nhóm (BillSplitter) $\rightarrow$ Lĩnh vực **Finance**.
  - Ghi chép tâm trạng (MoodJournal) $\rightarrow$ Lĩnh vực **Healthcare / Mental Wellbeing**.
  - Xem thời tiết (QuickWeather) $\rightarrow$ Lĩnh vực **Agriculture / Transportation**.

---

### 🎙️ Kịch bản Demo Buổi 2: Làm chủ Cursor IDE với Habit Tracker
*Giảng viên hướng dẫn cách làm việc với thư mục code thực tế bằng Cursor Agent Mode.*

#### 1. Demo phân biệt Ask Mode và Agent Mode (Chat Panel)
* **Hành động của GV**: Mở Cursor, kéo thư mục trống vào. Bấm `Cmd + L` (Mac) hoặc `Ctrl + L` (Windows) để mở Chat Panel.
* **Ask Mode**: Hỏi AI cách tổ chức cấu trúc thư mục cho một app React.
* **Agent Mode (bấm nút toggle chuyển sang Agent)**: Yêu cầu AI tự động tạo dự án React + TS sạch bằng lệnh terminal và tự cấu hình dự án.
  > *"Hãy khởi tạo một dự án React + TypeScript sử dụng Vite trong thư mục này. Hãy chạy lệnh cần thiết và tạo các file cấu trúc cơ bản."*
  * **Lưu ý giảng dạy**: Nhấn mạnh việc Agent tự động tạo file và chạy lệnh trong terminal bên dưới, người dùng chỉ cần nhấn **Approve** (Chấp nhận).

#### 2. Sử dụng Context Tag (`@`)
* **Hành động của GV**: Mở file `App.tsx` mới tạo. Yêu cầu AI viết tính năng Habit Tracker.
* **Prompt minh họa**:
  > *"Tôi muốn viết một component Habit Tracker trong file `src/components/HabitTracker.tsx`. Hãy tham chiếu cấu trúc của `@App.tsx` để tích hợp nó vào trang chính."*
  * **Lưu ý giảng dạy**: Chỉ ra cho học viên cách tag `@App.tsx` giúp AI hiểu đúng vị trí cần chèn mà không cần copy paste toàn bộ file vào chat box.

#### 3. Nguyên tắc dữ liệu In-Memory (Bộ nhớ tạm thời)
* **Lưu ý giảng dạy**: Rất nhiều học viên sẽ muốn lưu dữ liệu vĩnh viễn (Database). GV cần phân tích:
  * Trong khóa học ngắn hạn này, việc cài đặt Database, API server rất phức tạp và dễ lỗi cấu hình.
  * Chúng ta sử dụng React State để lưu dữ liệu tạm thời trong phiên làm việc. Giải thích rõ giới hạn: dữ liệu sẽ mất khi reload trang, nhưng đây là cách tối ưu nhất để tập trung vào logic UI của Vibe Coding.

---

## 🟦 BUỔI 3: TƯ DUY SẢN PHẨM & WORKFLOW 4 LỚP

### ⏱️ Phân bổ thời gian (120 phút)
* **00:00 - 00:20 (20')**: Giới thiệu Workflow 4 lớp chuyên nghiệp (PRD, Plan, Context, Review & Iterate).
* **00:20 - 00:50 (30')**: **Demo trực tiếp**: Áp dụng quy trình 4 lớp để thêm tính năng Thống kê (Biểu đồ) vào app Habit Tracker.
* **00:50 - 01:20 (30')**: Thực hành: Học viên tự viết PRD ngắn, tạo file `CLAUDE.md` và dùng Plan Mode trên dự án của mình.
* **01:20 - 01:40 (20')**: Trình bày và Review sản phẩm. Hướng dẫn cách đọc diff trước khi accept.
* **01:40 - 01:55 (15')**: Định hướng lộ trình tự học nâng cao (Git nâng cao, deploy cơ bản, cấu hình AI).
* **01:55 - 02:00 (05')**: Q&A và kết thúc khóa học.

---

### 🎙️ Kịch bản Demo Buổi 3: Quy trình 4 lớp chuyên nghiệp
*Giảng viên demo việc thêm tính năng hiển thị biểu đồ hoàn thành thói quen (Habit Completion Chart) vào dự án sẵn có.*

#### Lớp 1: Viết PRD ngắn (Spec)
* **Hành động của GV**: Tạo một file tên là `PRD-Chart.md` trong dự án. Viết ngắn gọn:
  ```markdown
  # PRD: Biểu đồ Thống kê Thói quen
  - Mục tiêu: Giúp người dùng thấy trực quan tỷ lệ hoàn thành thói quen.
  - Giao diện: Hiển thị một biểu đồ hình tròn (Pie Chart) thể hiện số thói quen đã hoàn thành hôm nay và chưa hoàn thành.
  - Tương tác: Tự động cập nhật khi người dùng tích/hủy tích thói quen trong danh sách.
  ```

#### Lớp 2: Lập Kế hoạch (Plan Mode)
* **Hành động của GV**: Bật Cursor Agent, nạp PRD và yêu cầu lập kế hoạch.
* **Prompt**:
  > *"Hãy đọc file `@PRD-Chart.md` và lập kế hoạch sửa đổi mã nguồn để thêm tính năng này. Hãy viết kế hoạch chi tiết ra trước và chờ tôi duyệt, không được code ngay."*
* **Lưu ý giảng dạy**: Nhấn mạnh với học viên việc kiểm tra xem AI định sửa đổi file nào. Trong trường hợp này, AI cần đề xuất cài đặt thư viện biểu đồ nhẹ (như `recharts`) và sửa file `HabitTracker.tsx`.

#### Lớp 3: Quản lý Ngữ cảnh (Context - `CLAUDE.md`)
* **Hành động của GV**: Giới thiệu file `CLAUDE.md`. Chỉ ra cách file này lưu trữ các lệnh build/dev và cấu trúc code.
* **Prompt**:
  > *"Đọc `@CLAUDE.md` để đảm bảo lệnh cài đặt thư viện biểu đồ là chính xác và tuân thủ phong cách viết code TypeScript của dự án."*

#### Lớp 4: Review & Iterate (Kiểm soát đầu ra)
* **Hành động của GV**: Sau khi AI sinh code, chỉ ra cách xem Diff (những dòng màu xanh thêm vào, màu đỏ bớt đi).
* **Quy tắc GV nhấn mạnh**:
  * Đọc kỹ những file AI định ghi đè.
  * Nếu phát hiện AI xóa nhầm code cũ $\rightarrow$ Nhấn **Reject** (Từ chối) và yêu cầu AI viết lại:
    > *"Bạn đã xóa mất phần hiển thị danh sách thói quen cũ. Hãy giữ nguyên danh sách đó và chỉ chèn thêm Component biểu đồ ở phía dưới cùng."*
  * Nếu AI sửa đúng $\rightarrow$ Nhấn **Accept** (Chấp nhận).

---

## 🛠️ PHỤ LỤC: XỬ LÝ SỰ CỐ & CÂU HỎI THƯỜNG GẶP (FOR INSTRUCTORS)

### 🚨 Các sự cố thường gặp trong lớp và cách giải quyết

#### 1. Học viên bị kẹt trong vòng lặp sửa lỗi của AI (Fix Loop)
* **Triệu chứng**: AI sửa lỗi này ra lỗi khác, học viên prompt liên tục 5-10 lần vẫn không chạy được app.
* **Giải pháp của GV**: 
  * Yêu cầu học viên dừng lại, không tiếp tục prompt sửa lỗi.
  * Hướng dẫn học viên sử dụng Git để rollback (trả code về trạng thái ổn định gần nhất): `git checkout .` hoặc `git stash`.
  * Hướng dẫn học viên viết lại prompt mô tả lỗi rõ ràng hơn bằng **Ask Mode** trước để tìm hiểu nguyên nhân thực sự trước khi sửa tiếp.

#### 2. Cursor Agent hoạt động chậm hoặc hết lượt dùng AI miễn phí
* **Triệu chứng**: Học viên dùng tài khoản miễn phí bị hết lượt gửi tin nhắn nhanh (Fast requests) hoặc bị giới hạn băng thông.
* **Giải pháp của GV**: 
  * Hướng dẫn học viên chuyển đổi model AI trong Cursor sang các model miễn phí khác (như Claude 3.5 Sonnet bản slow, hoặc GPT-4o-mini).
  * Khuyến khích học viên có thể dùng kết hợp Claude Web UI để sinh code rồi tự copy paste vào Cursor.

#### 3. AI tự động cài đặt các thư viện quá phức tạp hoặc không hoạt động
* **Triệu chứng**: AI tự ý cài đặt TailwindCSS, Redux, LocalStorage làm dự án bị lỗi dependency và crash server.
* **Giải pháp của GV**:
  * Nhấn mạnh nguyên tắc: Chỉ Approve (Chấp nhận) lệnh chạy terminal của Agent sau khi đã đọc và hiểu lệnh đó làm gì.
  * Nếu đã lỡ cài đặt bị lỗi $\rightarrow$ Hướng dẫn xóa thư mục `node_modules` và chạy lại `npm install` để khôi phục trạng thái cũ.

---

### 💬 Các câu hỏi Q&A phổ biến của học viên

* **Q: Em không biết một chút code nào thì sau khóa học có tự sửa được lỗi nếu AI làm sai không?**
  * *A: Có. Khóa học dạy bạn cách đọc lỗi trên trình duyệt (Console Log) hoặc terminal rồi copy lỗi đó gửi cho AI sửa. Bạn không cần tự viết code sửa lỗi, bạn chỉ cần mô tả đúng vấn đề cho AI.*
* **Q: Tại sao không dùng LocalStorage để lưu dữ liệu vĩnh viễn cho tiện?**
  * *A: Sử dụng LocalStorage sẽ kéo theo việc xử lý đồng bộ hóa dữ liệu, ép kiểu dữ liệu chuỗi (JSON stringify/parse), xử lý lỗi khi bộ nhớ đầy... Những việc này làm loãng mục tiêu học tập quy trình của chúng ta. Khi đã nắm chắc quy trình 4 lớp, bạn có thể dễ dàng yêu cầu AI tích hợp LocalStorage ở buổi sau.*
* **Q: Khóa học này có giúp em đi làm lập trình viên (Developer) được không?**
  * *A: Khóa học này trang bị cho bạn tư duy thiết kế phần mềm bằng AI để phục vụ nhu cầu cá nhân hoặc tối ưu hiệu suất công việc hiện tại. Để làm lập trình viên chuyên nghiệp, bạn sẽ cần học thêm các kiến thức nền tảng sâu hơn về cấu trúc dữ liệu, giải thuật, bảo mật và hệ thống.*
