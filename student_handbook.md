# CẨM NANG HỌC VIÊN (STUDENT HANDBOOK) — VIBE CODING 101

Chào mừng bạn đến với khóa học **Vibe Coding 101**! Cuốn cẩm nang này là người bạn đồng hành giúp bạn nắm vững quy trình phát triển sản phẩm với AI. Bạn không cần có nền tảng lập trình, chỉ cần một chiếc máy tính, sự tò mò và tư duy thiết kế để tự mình tạo nên các ứng dụng hữu ích.

---

## ⚡ BẢNG TRA CỨU NHANH (CHEAT SHEET) CURSOR IDE

Hãy bookmark trang này hoặc in ra để tra cứu nhanh các phím tắt và thao tác cốt lõi trong Cursor:

| Thao tác | Phím tắt trên Windows | Phím tắt trên Mac | Vai trò chính |
| :--- | :--- | :--- | :--- |
| **Mở Chat Panel** | `Ctrl + L` | `Cmd + L` | Hỏi đáp (Ask) hoặc yêu cầu Agent thực thi viết code. |
| **Sửa code trực tiếp** | `Ctrl + K` | `Cmd + K` | Bôi đen dòng code và yêu cầu AI chỉnh sửa nhanh tại chỗ. |
| **Mở Composer** | `Ctrl + I` | `Cmd + I` | Chế độ Agent nâng cao, tự động sửa đổi nhiều file cùng lúc. |
| **Thêm Ngữ cảnh** | Nhấn `@` trong ô chat | Nhấn `@` trong ô chat | Nạp thêm file (`@Files`), folder (`@Folders`) vào ngữ cảnh chat. |
| **Chấp nhận thay đổi** | Click nút `Accept` | Click nút `Accept` | Đồng ý lưu các thay đổi code do AI vừa viết. |
| **Từ chối thay đổi** | Click nút `Reject` | Click nút `Reject` | Bỏ qua code AI vừa viết và yêu cầu viết lại. |
| **Khôi phục (Rollback)** | Bấm `Discard Changes` | Bấm `Discard Changes` | Trả file về trạng thái chạy tốt gần nhất (ở tab Source Control). |

---

## 🟩 PHẦN 1: TƯ DUY VIBE CODING & VÒNG LẶP 5 BƯỚC

### 1. Vibe Coding là gì?
Vibe Coding **không phải** là việc bạn phó mặc hoàn toàn cho AI rồi mong đợi nó làm mọi thứ từ A-Z. Trong mô hình này:
* **Bạn đóng vai trò là Kiến trúc sư & Người kiểm duyệt**: Bạn đưa ra ý tưởng, thiết lập các yêu cầu (mô tả tính năng), và kiểm tra xem ứng dụng chạy có đúng ý mình không.
* **AI đóng vai trò là Người thực thi**: AI chịu trách nhiệm viết mã nguồn, thiết kế giao diện thô và sửa các lỗi lập trình.

#### 👤 Nguồn gốc & Xu hướng toàn cầu
* **Người khai sinh**: Thuật ngữ này được đặt ra bởi **Andrej Karpathy** (Cựu Giám đốc AI của Tesla, kỹ sư đồng sáng lập OpenAI). Nó mô tả trạng thái con người chỉ cần "vibe" (nêu ý tưởng bằng ngôn ngữ tự nhiên) còn AI tự tay viết code thực thi.
* **Từ của năm 2025**: Từ điển tiếng Anh danh tiếng **Collins Dictionary** đã chọn **"Vibe Coding"** làm **Từ của năm 2025** (Word of the Year 2025). Tần suất sử dụng từ này đã bùng nổ kể từ khi xuất hiện lần đầu tiên vào tháng 2/2025.
* **Dẫn chứng truyền thông**: Báo VnExpress đã có bài phân tích chi tiết: ['Vibe coding' trở thành Từ của năm 2025](https://vnexpress.net/vibe-coding-tro-thanh-tu-cua-nam-2025-4961135.html).
* **Nhận định quan trọng**: Alex Beecroft (CEO Collins) nhận định: *"Điều này báo hiệu bước chuyển đổi lớn trong phát triển phần mềm, khi AI giúp việc lập trình dễ tiếp cận hơn... cho thấy ngôn ngữ tự nhiên đang thay đổi căn bản cách chúng ta tương tác với máy tính."*

### 2. Vòng lặp 5 bước cốt lõi
Để tạo ra một ứng dụng chạy tốt, bạn sẽ đi qua vòng lặp 5 bước liên tục:

```mermaid
graph LR
    1[1. Ý tưởng & Phác thảo] --> 2[2. Prompt khởi tạo]
    2 --> 3[3. Trải nghiệm thử]
    3 --> 4[4. Prompt phản hồi lỗi/tính năng]
    4 --> 5[5. Đánh giá & Lặp lại]
    5 -->|Quay lại| 3
```

1. **Ý tưởng & Phác thảo**: Nghĩ ra tính năng và phác thảo giao diện cơ bản (Ví dụ: Giao diện gồm những nút nào? Bấm vào thì chuyện gì xảy ra?).
2. **Prompting & Tạo bản dựng đầu tiên**: Viết prompt gửi AI để tạo ra file code ban đầu.
3. **Trải nghiệm & Tìm điểm chưa tốt**: Tự tay bấm thử ứng dụng trên trình duyệt để phát hiện lỗi hoặc những chỗ chưa tối ưu.
4. **Prompt phản hồi chi tiết**: Gửi lỗi hoặc yêu cầu cải tiến kèm mô tả cụ thể cho AI.
5. **Đánh giá & Tiếp tục lặp**: Xem kết quả mới, kiểm tra và tiếp tục hoàn thiện.

---

### 💡 Ví dụ thực tế: Khởi tạo ứng dụng Habit Tracker (Theo dõi Thói quen)

**Bước 1: Lên ý tưởng & Phác thảo**
* Tên ứng dụng: **Habit Tracker**
* Giao diện: Gồm tiêu đề, một ô nhập thói quen mới, một nút "Thêm", và một danh sách hiển thị các thói quen.
* Mỗi thói quen trong danh sách có một ô tích (Checkbox) để đánh dấu đã hoàn thành và một nút "Xóa".

**Bước 2: Prompt đầu tiên gửi AI**
Bạn mở Claude (Web UI) hoặc ChatGPT và gửi prompt sau:
> *"Tôi muốn tạo một trang web theo dõi thói quen Habit Tracker đơn giản chạy trên trình duyệt. Ứng dụng này chỉ dùng một file HTML duy nhất chứa giao diện và logic. Yêu cầu: Giao diện hiện đại tối giản (tông màu tối dark mode), có ô nhập thói quen kèm nút 'Thêm', danh sách hiển thị các thói quen đã nhập. Mỗi thói quen có checkbox để đánh dấu hoàn thành và nút 'Xóa'. Hãy viết toàn bộ code trong một khối duy nhất để tôi dễ copy."*

**Hành động**: Lưu code AI trả về thành file `index.html` trên máy tính và click đúp để mở chạy trên trình duyệt.

**Bước 3: Trải nghiệm & Tìm lỗi**
Bạn nhận thấy: Khi bấm nút "Thêm" mà không nhập chữ gì, ứng dụng vẫn thêm một dòng trống vào danh sách. Đây là một lỗi logic (anti-pattern).

**Bước 4: Prompt sửa lỗi**
Bạn phản hồi lại cho AI:
> *"Khi tôi không nhập gì vào ô input và nhấn nút Thêm, ứng dụng vẫn tạo ra một thói quen trống. Hãy sửa lại logic: Không cho phép thêm thói quen trống, hiển thị thông báo nhắc nhở nếu người dùng bỏ trống ô nhập."*

**Bước 5: Cập nhật & Kiểm tra**
Copy code mới đè lên file `index.html` cũ, tải lại (reload) trang web và kiểm tra. Lỗi đã được khắc phục!

---

## 🟨 PHẦN 2: LÀM CHỦ CURSOR IDE & QUẢN LÝ DỮ LIỆU

Khi ứng dụng phát triển lớn hơn, việc copy paste cả file HTML dài sẽ rất bất tiện. Chúng ta sẽ chuyển sang sử dụng **Cursor IDE** để phát triển chuyên nghiệp với cấu trúc React + Vite.

### 1. Cách mở dự án trong Cursor
1. Mở Cursor.
2. Chọn **File -> Open Folder** và chọn thư mục dự án của bạn (ví dụ: `starter-template`).
3. Bạn sẽ thấy danh sách các tệp tin hiển thị ở thanh bên trái (Sidebar).

### 2. Phân biệt Ask Mode và Agent Mode trong Chat Panel (`Cmd + L`)
Ở góc phải màn hình là Chat Panel của Cursor. Hãy chú ý nút chuyển đổi (Toggle) giữa hai chế độ:
* **Ask Mode (Chế độ Hỏi đáp)**: 
  - *Khi nào dùng*: Khi bạn muốn giải thích một đoạn code khó hiểu, hoặc muốn hỏi nguyên nhân gây ra một lỗi cụ thể.
  - *Cách hoạt động*: AI chỉ trả lời bằng văn bản hướng dẫn, không tự động sửa đổi file của bạn.
* **Agent Mode (Chế độ Người thực thi)**:
  - *Khi nào dùng*: Khi bạn muốn AI viết tính năng mới, tạo file mới, cài đặt thư viện hoặc sửa lỗi hàng loạt.
  - *Cách hoạt động*: AI sẽ tự động đọc các file liên quan, thực hiện sửa đổi trực tiếp vào code và chạy lệnh terminal nếu được bạn đồng ý (Approve).

### 3. Sử dụng Context Tag (`@`) để chỉ định file
Để AI sửa đúng chỗ và không bị "ảo tưởng" (hallucination), bạn cần chỉ rõ AI nên đọc file nào.
* Gõ `@` trong ô chat của Cursor, chọn `Files` rồi chọn file bạn muốn AI tham chiếu (Ví dụ: `@App.tsx`, `@index.css`).
* **Ví dụ prompt**: *"Hãy đọc `@App.tsx` và thêm tính năng lọc các thói quen đã hoàn thành."*

### 4. Nguyên tắc dữ liệu In-Memory (Bộ nhớ tạm thời)
> [!IMPORTANT]
> **Quy tắc quan trọng**: Trong khóa học này, toàn bộ dữ liệu của ứng dụng sẽ được lưu bằng trạng thái tạm thời trong bộ nhớ của React State (`useState`).
> * **Đặc điểm**: Dữ liệu sẽ biến mất và quay về trạng thái mặc định mỗi khi bạn tải lại (reload) trình duyệt.
> * **Tại sao lại dùng cách này?**: Việc lưu trữ dữ liệu vĩnh viễn (như Database hay LocalStorage) yêu cầu cấu hình kỹ thuật phức tạp và dễ gây ra lỗi đồng bộ hóa. Tập trung vào lưu trữ tạm thời giúp bạn nắm chắc logic điều khiển giao diện UI và quy trình làm việc với AI một cách nhanh nhất.

---

## 🟦 PHẦN 3: WORKFLOW 4 LỚP CHUYÊN NGHIỆP

Để không bị lạc hướng khi ứng dụng ngày càng phức tạp, các lập trình viên chuyên nghiệp áp dụng **Workflow 4 lớp** dưới đây:

```
[Lớp 1: PRD/Spec] ──> [Lớp 2: Kế hoạch (Plan)] ──> [Lớp 3: Ngữ cảnh (Context)] ──> [Lớp 4: Kiểm duyệt (Review)]
```

### 1. Lớp 1: Thiết lập Đặc tả (PRD / Spec)
Trước khi yêu cầu AI viết code, hãy tự viết một bản mô tả ngắn (PRD) cho tính năng đó.
* **Ví dụ**: Bạn muốn thêm biểu đồ thống kê thói quen vào Habit Tracker. Hãy tạo file `PRD-Chart.md` trong dự án với nội dung:
  ```markdown
  # PRD: Biểu đồ Thống kê Thói quen
  - Mục tiêu: Hiển thị biểu đồ hình tròn thể hiện tỷ lệ thói quen đã hoàn thành.
  - Giao diện: Đặt ở dưới danh sách thói quen. Tông màu phù hợp với giao diện tối.
  - Logic: Tự động cập nhật phần trăm khi người dùng tích chọn hoặc xóa thói quen.
  ```

### 2. Lớp 2: Lập Kế hoạch (Plan Mode)
Hãy yêu cầu AI đọc PRD và đề xuất kế hoạch triển khai trước, tuyệt đối không cho AI tự ý sửa code ngay lập tức.
* **Prompt gửi Agent**: *"Đọc `@PRD-Chart.md` và lập kế hoạch (Implementation Plan) chi tiết. Đợi tôi duyệt kế hoạch này rồi mới thực thi code."*
* **Việc bạn cần làm**: Đọc kỹ danh sách các file AI định sửa đổi. Nếu thấy hợp lý, hãy phản hồi: *"Kế hoạch tốt, hãy thực thi."*

### 3. Lớp 3: Chuẩn bị Ngữ cảnh (Context)
Sử dụng file `CLAUDE.md` ở thư mục gốc để làm "bộ nhớ dài hạn" của dự án. File này chứa các thông tin:
* Các lệnh chạy ứng dụng (Ví dụ: `npm run dev` để chạy thử).
* Quy tắc viết code của dự án.
* Cấu trúc các thư mục chính.
* AI sẽ đọc file này ở đầu mỗi phiên để luôn đi đúng hướng.

### 4. Lớp 4: Review & Iterate (Kiểm soát đầu ra)
Khi AI hoàn thành việc viết code, Cursor sẽ hiển thị giao diện so sánh code cũ và mới (giao diện **Diff**):
* Dòng màu **đỏ**: Code cũ bị xóa đi.
* Dòng màu **xanh**: Code mới được thêm vào.
* **Quy tắc vàng**: Đọc kỹ các thay đổi.
  - Nếu AI vô tình xóa mất code cũ đang chạy ổn định $\rightarrow$ Nhấn **Reject** (Từ chối) và yêu cầu AI sửa lại.
  - Nếu mọi thứ chính xác $\rightarrow$ Nhấn **Accept** (Chấp nhận) và chạy thử ứng dụng.

---

## 🚨 PHẦN 4: HƯỚNG DẪN CỨU HỘ DỰ ÁN & GIT ROLLBACK

Trong quá trình Vibe Coding, chắc chắn bạn sẽ gặp phải tình huống ứng dụng bị lỗi hoặc AI viết code làm hỏng tính năng cũ. Đừng hoảng loạn, hãy áp dụng quy trình cứu hộ sau:

### 1. Cách đọc lỗi trên trình duyệt (Console Log)
Khi ứng dụng không hoạt động hoặc nút bấm không phản hồi:
1. Click chuột phải vào vị trí bất kỳ trên trang web -> Chọn **Inspect** (Kiểm tra).
2. Chọn tab **Console**.
3. Bạn sẽ thấy các dòng thông báo lỗi màu đỏ (đây chính là nguyên nhân gây lỗi).
4. **Hành động**: Copy toàn bộ dòng báo lỗi đỏ này, dán vào Chat Panel của Cursor và hỏi AI bằng **Ask Mode**: *"Trình duyệt báo lỗi này trong console: [dán lỗi vào đây]. Hãy giải thích nguyên nhân và đề xuất cách khắc phục."*

### 2. Thoát khỏi vòng lặp sửa lỗi (Fix Loop)
* **Vấn đề**: Đôi khi AI sửa lỗi này lại sinh ra một lỗi khác, bạn prompt 3-4 lần liên tục ứng dụng vẫn hỏng.
* **Giải pháp**: Hãy dừng lại ngay lập tức. Không tiếp tục prompt yêu cầu AI sửa nữa. Chúng ta cần đưa dự án về trạng thái chạy tốt gần nhất (Rollback).

### 3. Khôi phục mã nguồn (Git Rollback) bằng giao diện Cursor
Bạn không cần dùng các dòng lệnh Terminal phức tạp. Hãy làm theo các bước trực quan sau:

1. Click vào biểu tượng **Source Control** ở thanh công cụ bên trái Cursor (biểu tượng 3 vòng tròn nối với nhau bằng các đường thẳng).
2. Bạn sẽ thấy danh sách các file đã bị thay đổi (Changes).
3. Di chuột vào file bạn muốn khôi phục hoặc thư mục chính, click vào biểu tượng mũi tên xoay ngược (**Discard Changes**).
4. Xác nhận đồng ý khôi phục. Toàn bộ code lỗi do AI vừa sinh ra sẽ bị xóa bỏ hoàn toàn, trả lại trạng thái code sạch sẽ, chạy tốt trước đó của bạn.
5. Quay lại bước **Lập kế hoạch (Plan Mode)** để phân tích lại yêu cầu một cách kỹ lưỡng hơn.

---

Chúc bạn có những trải nghiệm Vibe Coding thú vị và tạo ra nhiều ứng dụng hữu ích của riêng mình!
