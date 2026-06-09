# Tài liệu Đặc tả Yêu cầu Sản phẩm (PRD): Ứng dụng Web LingoCard (Phiên bản cho Lovable.dev)

> [!NOTE]
> Tài liệu đặc tả (PRD) này là một ví dụ thực tế được xây dựng theo phương pháp **Spec-Driven Development (SDD)**. Trước khi viết prompt cho AI, học viên phác thảo tài liệu này để định nghĩa rõ: Tính năng (Features), Luồng người dùng (User Flows), Cấu trúc dữ liệu (Data Structure), và các Quy tắc quan trọng (Important Rules). Việc này cung cấp ngữ cảnh đầy đủ giúp AI sinh mã nguồn chính xác nhất.

---

Tài liệu này đặc tả chi tiết các yêu cầu tính năng, logic hoạt động và lộ trình 5 bước để xây dựng ứng dụng **LingoCard** từ con số 0 trên [Lovable.dev](https://lovable.dev/). LingoCard là một ứng dụng học từ vựng dạng thẻ tương tác (Flashcard) tích hợp các cơ chế trò chơi hóa (Gamification) và lưu trữ cục bộ (Local Storage).

---

## 1. Tuyên bố Vấn đề (Problem Statement)
Các ứng dụng học từ vựng thông thường dễ gây nhàm chán và khó tạo thói quen học tập đều đặn. Đối với học viên mới bắt đầu tiếp cận lập trình ứng dụng bằng AI (Vibe Coding), việc xây dựng một sản phẩm có đầy đủ các yếu tố sau là vô cùng quan trọng để hiểu vòng đời sản phẩm:
- **Tính duy trì (Retention):** Dữ liệu học tập cần được lưu trữ bền vững để không bị mất khi reload trình duyệt.
- **Động lực học tập (Gamification):** Hệ thống tích lũy điểm số (XP), chuỗi ngày học liên tiếp (Streak) và Huy hiệu thành tựu (Badges) để khuyến khích học viên duy trì việc học hàng ngày.
- **Trải nghiệm UX/UI cao cấp:** Giao diện Single Page Application (SPA) mượt mà có Bottom Navigation thiết kế chuẩn ứng dụng di động, kết hợp với các hiệu ứng chuyển cảnh và ăn mừng sống động.

---

## 2. Giải pháp Sản phẩm (Solution)
Xây dựng ứng dụng **LingoCard** hoàn chỉnh trên Lovable.dev với các thành phần cốt lõi:
- **Cấu trúc Single Page Application (SPA):** Sử dụng thanh điều hướng Bottom Navigation Bar ở chân trang để chuyển đổi mượt mà giữa 3 màn hình: Bảng điều khiển (Dashboard), Học tập (Learn), và Hồ sơ (Profile).
- **Học thẻ từ vựng 3D tương tác:** Thẻ học có hiệu ứng xoay lật 3D 180 độ khi chạm vào. Phía dưới thẻ gồm nút "Đã thuộc" (slide-out thẻ hiện tại và cộng điểm) và "Cần xem lại" (đưa thẻ về cuối hàng đợi học).
- **Lưu trữ dữ liệu qua Local Storage:** Tự động đồng bộ hóa thông tin người dùng, điểm XP, chuỗi Streak, danh sách thẻ từ tự tạo và danh sách các thẻ đã thuộc hoàn toàn.
- **Tính năng Gamification:**
  - Hiệu ứng bắn pháo hoa ăn mừng (`canvas-confetti`) khi hoàn thành một phiên học vựng.
  - Hệ thống Huy hiệu (Badges) động trong tab Hồ sơ, tự động mở khóa theo tiến trình của học viên.

---

## 3. Câu chuyện Người dùng (User Stories)

### 3.1. Trải nghiệm Học tập & Tương tác Thẻ
1. **Là một** học viên, **tôi muốn** bấm vào thẻ học để xoay lật 3D 180 độ, **để** tôi có thể xem nghĩa Tiếng Việt, loại từ, và một icon minh họa ở mặt sau.
2. **Là một** học viên, **tôi muốn** bấm nút "Đã thuộc", **để** thẻ hiện tại biến mất với hiệu ứng trượt mượt mà và tôi được cộng thêm 10 điểm XP.
3. **Là một** học viên, **tôi muốn** bấm nút "Cần xem lại", **để** thẻ từ này được đưa về cuối hàng đợi học để tôi ôn lại ngay trong phiên hiện tại.
4. **Là một** học viên, **tôi muốn** nhìn thấy thanh tiến trình (progress bar) hiển thị số từ đã học trên tổng số từ của phiên, **để** tôi theo dõi được mức độ hoàn thành của mình.
5. **Là một** học viên, **tôi muốn** nhìn thấy màn hình chúc mừng kết quả học tập có hiệu ứng bắn pháo hoa khi hoàn thành toàn bộ thẻ, **để** tôi cảm thấy được khích lệ và có động lực học tiếp.

### 3.2. Lưu trữ cục bộ & Đồng bộ dữ liệu
6. **Là một** học viên, **tôi muốn** ứng dụng tự động lưu điểm XP và chuỗi ngày học (Streak) vào Local Storage, **để** điểm số của tôi không bị reset khi đóng trình duyệt hoặc tải lại trang.
7. **Là một** học viên, **tôi muốn** những từ tôi đã học thuộc ("Đã thuộc") không xuất hiện lại trong danh sách học của những lần tiếp theo, **để** tôi tập trung học từ mới.
8. **Là một** học viên, **tôi muốn** có nút "Khôi phục cài đặt gốc" (Reset), **để** tôi có thể xóa toàn bộ dữ liệu lưu trữ cũ và bắt đầu học lại từ đầu khi cần.

### 3.3. Điều hướng & Quản lý màn hình
9. **Là một** người dùng di động, **tôi muốn** sử dụng thanh điều hướng Bottom Navigation Bar, **để** tôi dễ dàng thao tác chuyển màn hình bằng một tay.
10. **Là một** học viên, **tôi muốn** truy cập tab Bảng điều khiển (Dashboard) để xem tổng quan ngọn lửa Streak và các bộ từ vựng có sẵn, **để** tôi bắt đầu nhanh phiên học mới.
11. **Là một** học viên, **tôi muốn** truy cập tab Hồ sơ (Profile) để thay đổi tên hiển thị, thêm từ mới cá nhân, và xem các Huy hiệu đã đạt được, **để** tôi theo dõi sự tiến bộ của bản thân.

---

## 4. Quyết định Thiết kế & Kỹ thuật

### 4.1. Cấu trúc Trạng thái (Application State)
Ứng dụng sẽ quản lý các trạng thái sau để đồng bộ toàn bộ giao diện:
*   `activeTab`: Trạng thái tab hiện tại (`'dashboard' | 'learn' | 'profile'`).
*   `cards`: Danh sách tất cả Flashcards (nạp từ Local Storage, nếu trống sẽ nạp bộ từ mặc định ban đầu).
*   `currentSessionQueue`: Hàng đợi các thẻ từ đang học trong phiên hiện tại.
*   `xp`: Số điểm tích lũy của người dùng.
*   `streak`: Số ngày học liên tiếp.
*   `lastActiveDate`: Ngày cuối cùng hoàn thành phiên học (dùng để kiểm tra và tính toán logic Streak).
*   `learnedCardIds`: Mảng chứa các ID thẻ đã học thuộc hoàn toàn.
*   `username`: Tên người dùng hiển thị.

### 4.2. Schema Lưu trữ Local Storage
Thông tin được đồng bộ và lưu trữ dưới dạng JSON với các khóa sau:
```typescript
{
  "lingocard_xp": number,
  "lingocard_streak": number,
  "lingocard_last_date": string, // Định dạng YYYY-MM-DD
  "lingocard_custom_cards": Flashcard[], // Danh sách thẻ từ do người dùng tự thêm
  "lingocard_learned_ids": string[], // Mảng các ID thẻ đã học thuộc hoàn toàn
  "lingocard_username": string
}
```

### 4.3. Logic Hàng đợi Phiên học (Session Queue Logic)
*   Khi người dùng nhấp vào một bộ thẻ trên Dashboard để bắt đầu học:
    *   Hệ thống lọc ra các thẻ chưa thuộc (các thẻ có ID không nằm trong mảng `lingocard_learned_ids`).
    *   Nạp danh sách thẻ chưa thuộc này vào `currentSessionQueue`.
*   Nếu người dùng nhấn **"Đã thuộc"**:
    *   Thêm ID của thẻ đó vào `lingocard_learned_ids`.
    *   Cộng `xp` thêm 10 điểm.
    *   Loại bỏ thẻ đó khỏi `currentSessionQueue` và chuyển sang thẻ tiếp theo.
*   Nếu người dùng nhấn **"Cần xem lại"**:
    *   Di chuyển thẻ từ đầu hàng đợi xuống cuối mảng `currentSessionQueue` và hiển thị thẻ tiếp theo.

### 4.4. Logic Tính toán Streak (Chuỗi ngày học)
*   **Điều kiện hoàn thành phiên học ngày:** Người dùng nhấn "Đã thuộc" ít nhất 5 thẻ hoặc hoàn thành toàn bộ thẻ trong hàng đợi phiên học.
*   Khi điều kiện trên được thỏa mãn:
    *   Lấy ngày hiện tại (`today` định dạng `YYYY-MM-DD`).
    *   Nếu `lastActiveDate === today`: Giữ nguyên streak (đã học và tính streak cho ngày hôm nay rồi).
    *   Nếu `lastActiveDate === yesterday` (ngày hôm qua): Tăng `streak` lên 1 và cập nhật `lastActiveDate = today`.
    *   Nếu `lastActiveDate` trống hoặc xa hơn hôm qua: Thiết lập `streak = 1` và cập nhật `lastActiveDate = today`.

---

## 5. Danh sách Từ vựng mặc định ban đầu (Default Cards)
Ứng dụng nên khởi tạo sẵn một bộ từ mặc định về chủ đề Công nghệ/Vibe Coding để học viên bắt đầu trải nghiệm ngay:
1.  **AI (Artificial Intelligence)**: Trí tuệ nhân tạo - Noun - *Minh họa: Bot*
2.  **Vibe Coding**: Lập trình bằng ngôn ngữ tự nhiên và AI Agent - Noun - *Minh họa: Sparkles*
3.  **Frontend**: Giao diện người dùng của ứng dụng - Noun - *Minh họa: Layout*
4.  **Backend**: Hệ thống máy chủ và cơ sở dữ liệu phía sau - Noun - *Minh họa: Database*
5.  **API (Application Programming Interface)**: Chất kết dính truyền tải dữ liệu giữa Frontend và Backend - Noun - *Minh họa: Link*

---

## 6. Kế hoạch Kiểm thử Thủ công (Manual QA Checklist)
1.  **Kiểm thử Lật thẻ:** Bấm vào thẻ ở màn hình Learn, xác nhận thẻ xoay 180 độ mượt mà và hiển thị đúng nghĩa tiếng Việt kèm Icon tương ứng.
2.  **Kiểm thử Chuyển thẻ:** 
    *   Bấm "Đã thuộc" xem thẻ tiếp theo có xuất hiện không, điểm XP có tăng thêm 10 không.
    *   Bấm "Cần xem lại" 2-3 lần, xác nhận thẻ đó xuất hiện lại ở cuối hàng đợi sau khi đã học qua các thẻ khác.
3.  **Kiểm thử Local Storage:**
    *   Đóng tab, mở lại trang hoặc tải lại (F5), xác nhận điểm XP, Streak và danh sách từ đã thuộc vẫn được giữ nguyên.
    *   Nhấn nút "Reset", xác nhận Local Storage bị xóa sạch và dữ liệu khôi phục về mặc định ban đầu.
4.  **Kiểm thử Chuyển Tab SPA:** Bấm các biểu tượng ở Bottom Navigation, kiểm tra xem nội dung màn hình tương ứng thay đổi chính xác mà không reload trang.

---

## 7. Lộ trình 5 Prompt Ngắn gọn gửi lên Lovable.dev

*(Copy lần lượt từng prompt rút gọn dưới đây để tiết kiệm token khi nhập vào Lovable.dev)*

---

### 🚀 PROMPT 1: LAYOUT & BOTTOM NAVIGATION
```text
Tạo app SPA LingoCard (Mobile-First, Tailwind, Lucide). Thiết lập Bottom Navigation Bar 3 tab: "Bảng điều khiển" (Dashboard), "Học tập" (Learn), "Hồ sơ" (Profile). 
- Dashboard: Banner chào mừng, XP (0), Streak (0 Ngày), nút "Bắt đầu học", và danh mục từ vựng gợi ý. 
- Profile: Avatar, tên người dùng (cho phép sửa), danh sách Huy hiệu (bị mờ/grayscale).
Thiết kế hiện đại, bo góc mềm mại, sử dụng gradient nhẹ nhàng.
```

---

### 🚀 PROMPT 2: INTERACTIVE 3D FLASHCARD
```text
Xây dựng tab "Học tập" (Learn): Flashcard 3D ở giữa màn hình, lật 180 độ khi click. 
- Mặt trước: Từ tiếng Anh, loại từ (Noun, Verb...), gợi ý "Chạm để lật". 
- Mặt sau: Nghĩa tiếng Việt, icon Lucide phù hợp nghĩa từ.
- Dưới thẻ: Nút "Cần xem lại" (đỏ pastel) và "Đã thuộc" (xanh pastel, click thẻ slide-out trượt đi). 
- Trên thẻ: Progress bar hiển thị % từ đã hoàn thành. 
Khởi tạo 5 thẻ từ mẫu về Công nghệ (AI, Vibe Coding, Frontend, Backend, API) làm dữ liệu mặc định.
```

---

### 🚀 PROMPT 3: SESSION QUEUE & CONFETTI
```text
Lập trình hàng đợi học (Session Queue) cho tab Learn:
- Khi bắt đầu, nạp từ chưa thuộc vào hàng đợi. 
- Bấm "Cần xem lại" -> chuyển từ hiện tại xuống cuối hàng đợi. 
- Bấm "Đã thuộc" -> cộng 10 XP, xóa từ khỏi hàng đợi, chuyển từ tiếp theo.
- Khi hàng đợi trống: Hiển thị màn Chúc mừng tổng kết (XP, Streak, số từ thuộc) kèm bắn pháo hoa ăn mừng (canvas-confetti). Thêm nút "Học tiếp" (học lại) và "Quay lại Bảng điều khiển".
```

---

### 🚀 PROMPT 4: LOCALSTORAGE & STREAK LOGIC
```text
Tích hợp LocalStorage lưu trữ: XP, danh sách ID từ đã thuộc, custom cards, streak, ngày học cuối (YYYY-MM-DD), tên người dùng.
- Logic Streak: Học hết từ hoặc tối thiểu 5 từ/ngày -> nếu trùng ngày giữ nguyên; hôm sau liên tiếp tăng streak +1; cách ngày reset streak = 1. Cập nhật ngày học cuối.
- Trong Profile: Cho lưu Username mới; thêm nút "Reset All" để xóa sạch LocalStorage và nạp lại 5 từ mặc định.
```

---

### 🚀 PROMPT 5: BADGES & CUSTOM CARDS
```text
Hoàn thiện hệ thống Huy hiệu trong Profile và tính năng thêm từ:
- Huy hiệu tự động mở khóa (đổi từ grayscale sang rực rỡ, lấp lánh): "Người Mới" (>=50 XP), "Kiên Trì" (streak >=3 ngày), "Thông Thái" (đã thuộc cả 5 từ mặc định).
- Thêm form "Thêm từ mới" ở Profile hoặc Dashboard (Từ, loại từ, nghĩa, chọn icon). Từ mới lưu vào LocalStorage và tự động xuất hiện trong danh sách học.
- Rà soát các tab, nút bấm đảm bảo mượt mà, phản hồi tốt trên mobile.
```
