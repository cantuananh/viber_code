# Tài liệu Đặc tả Yêu cầu Sản phẩm (PRD): Ứng dụng Web LingoCard

Dựa trên mã nguồn hiện tại của [starter-template](file:///Users/wanbi/Vibe-Coding-101/starter-template) (sử dụng React, TypeScript, Vite và Lucide React), tài liệu này đặc tả chi tiết các yêu cầu và lộ trình nâng cấp LingoCard thành một ứng dụng học tập Gamification hoàn chỉnh.

---

## 1. Tuyên bố Vấn đề (Problem Statement)
Phiên bản [starter-template](file:///Users/wanbi/Vibe-Coding-101/starter-template) hiện tại mới chỉ cung cấp các tương tác cơ bản (thêm thẻ, xóa thẻ, lật thẻ) ở mức in-memory state (dữ liệu bị mất hoàn toàn khi reload trang). 

Để LingoCard trở thành một ứng dụng học tập thực tế và hấp dẫn cho học viên khóa học **Vibe Coding 101**, ứng dụng cần giải quyết các vấn đề sau:
- **Thiếu tính duy trì (Retention):** Dữ liệu học tập chưa được lưu trữ bền vững.
- **Thiếu động lực học tập (Gamification):** Chưa có hệ thống điểm số (XP), chuỗi ngày học liên tiếp (Streak) và Huy hiệu thành tựu (Badges) để khuyến khích thói quen học hàng ngày.
- **Trải nghiệm UX hạn chế:** Ứng dụng hiện tại chỉ hiển thị một màn hình duy nhất kết hợp cả form và danh sách thẻ, chưa có cấu trúc chuyển hướng ứng dụng di động mượt mà (SPA Bottom Navigation) để chuyển đổi giữa Dashboard, Học tập và Hồ sơ.

---

## 2. Giải pháp (Solution)
Nâng cấp và chuyển đổi [starter-template](file:///Users/wanbi/Vibe-Coding-101/starter-template) hiện có thành một Web Application hoàn chỉnh:
- **Cấu trúc Single Page Application (SPA):** Sử dụng JavaScript để ẩn/hiện các tab (Bảng điều khiển, Học tập, Hồ sơ) thông qua thanh điều hướng Bottom Navigation di động.
- **Học thẻ 3D nâng cao:** Tách rời tương tác lật thẻ và logic lưu danh sách học. Bổ sung nút "Đã thuộc" (slide-out biến mất và cộng điểm) và "Cần xem lại" (đẩy về cuối hàng đợi).
- **Lưu trữ LocalStorage bền vững:** Tự động đồng bộ hóa Streak, điểm XP và danh sách từ vựng đã học thuộc của người dùng.
- **Trải nghiệm Gamification sống động:**
  - Tích hợp hiệu ứng pháo hoa chúc mừng (`canvas-confetti`) khi hoàn thành phiên học.
  - Xây dựng hệ thống Huy hiệu trong tab Hồ sơ, tự động mở khóa dựa trên dữ liệu tích lũy.

---

## 3. Câu chuyện Người dùng (User Stories)

### 3.1. Trải nghiệm Học tập & Tương tác Thẻ
1. **As a** học viên, **I want to** bấm vào thẻ học để xoay lật 3D 180 độ, **so that** tôi có thể xem định nghĩa tiếng Việt và hình minh họa dễ thương ở mặt sau.
2. **As a** học viên, **I want to** bấm nút "Đã thuộc", **so that** thẻ hiện tại biến mất với hiệu ứng trượt mượt mà và tôi được cộng 10 điểm XP.
3. **As a** học viên, **I want to** bấm nút "Cần xem lại", **so that** thẻ từ này được đưa về cuối danh sách để tôi học lại ngay trong phiên hiện tại.
4. **As a** học viên, **I want to** nhìn thấy thanh tiến trình (progress bar) hiển thị số từ đã học trên tổng số từ của phiên, **so that** tôi biết mình đã hoàn thành được bao nhiêu phần trăm.
5. **As a** học viên, **I want to** nhìn thấy màn hình chúc mừng kết quả học tập có bắn pháo hoa khi học hết từ, **so that** tôi cảm thấy được khích lệ và có động lực học tiếp.

### 3.2. Lưu trữ cục bộ & Đồng bộ dữ liệu
6. **As a** học viên bận rộn, **I want** ứng dụng tự động lưu điểm XP và chuỗi ngày học (Streak) vào LocalStorage, **so that** điểm số của tôi không bị mất khi đóng trình duyệt hoặc F5.
7. **As a** học viên, **I want** những từ tôi đã đánh dấu "Đã thuộc" không xuất hiện lại trong danh sách học của những ngày tiếp theo, **so that** tôi tập trung học các từ mới.
8. **As a** học viên, **I want to** có nút khôi phục cài đặt gốc (Reset), **so that** tôi có thể xóa toàn bộ dữ liệu lưu trữ cũ và học lại từ đầu khi cần.

### 3.3. Điều hướng & Quản lý màn hình
9. **As a** người dùng di động, **I want to** sử dụng thanh điều hướng dưới cùng (Bottom Navigation Bar) để chuyển tab, **so that** tôi dễ dàng thao tác bằng một tay.
10. **As a** học viên, **I want to** truy cập tab Bảng điều khiển (Dashboard) để xem tổng quan ngọn lửa Streak và các bộ từ vựng có sẵn, **so that** tôi nhanh chóng bắt đầu phiên học mới.
11. **As a** học viên, **I want to** truy cập tab Hồ sơ (Profile) để đổi tên hiển thị và xem các Huy hiệu đã đạt được, **so that** tôi theo dõi được thành tích cá nhân của mình.

---

## 4. Quyết định Thiết kế & Kỹ thuật (Implementation Decisions)

### 4.1. Cấu trúc Mô-đun (Architecture)
*   **Single-file State Manager:** Sử dụng React State tập trung tại [App.tsx](file:///Users/wanbi/Vibe-Coding-101/starter-template/src/App.tsx) để quản lý:
    *   `activeTab`: `'dashboard' | 'learn' | 'profile'`
    *   `cards`: Danh sách Flashcards tải lên từ LocalStorage (nếu trống sẽ dùng `DEFAULT_CARDS`).
    *   `currentSessionQueue`: Hàng đợi các thẻ từ đang học trong phiên hiện tại (danh sách này thay đổi liên tục khi người dùng nhấn "Xem lại").
    *   `xp`: Số điểm tích lũy (kiểu số nguyên).
    *   `streak`: Số ngày học liên tiếp (kiểu số nguyên).
    *   `lastActiveDate`: Ngày cuối cùng hoàn thành phiên học (dùng để kiểm tra logic Streak).
    *   `unlockedBadges`: Mảng chứa các ID huy hiệu đã mở khóa.

### 4.2. Schema Lưu trữ LocalStorage
Thông tin được lưu trữ dưới dạng JSON với các key sau:
```typescript
{
  "lingocard_xp": number,
  "lingocard_streak": number,
  "lingocard_last_date": string, // Định dạng YYYY-MM-DD
  "lingocard_custom_cards": Flashcard[], // Bộ thẻ do người dùng tự tạo thêm
  "lingocard_learned_ids": string[], // Mảng các ID thẻ đã học thuộc hoàn toàn
  "lingocard_username": string
}
```

### 4.3. Logic Hàng đợi Phiên học (Session Queue Logic)
*   Khi người dùng nhấn vào một bộ thẻ hoặc nhấn nút "Bắt đầu học":
    *   Hệ thống lọc ra các thẻ từ chưa thuộc (nằm ngoài mảng `lingocard_learned_ids`).
    *   Sao chép danh sách này vào trạng thái tạm thời `currentSessionQueue`.
*   Nếu bấm **"Đã thuộc"**:
    *   Thêm ID của thẻ vào danh sách `lingocard_learned_ids`.
    *   Cộng `xp += 10`.
    *   Loại bỏ thẻ khỏi `currentSessionQueue` và chuyển sang thẻ tiếp theo.
*   Nếu bấm **"Cần xem lại"**:
    *   Lấy thẻ hiện tại ra khỏi đầu `currentSessionQueue` và đẩy xuống cuối mảng `currentSessionQueue`.
    *   Chuyển sang thẻ tiếp theo trong hàng đợi.

### 4.4. Logic Tính toán Streak (Chuỗi ngày học)
*   Định nghĩa "Hoàn thành phiên học ngày": Người dùng nhấn "Đã thuộc" ít nhất 5 thẻ hoặc hoàn thành toàn bộ thẻ trong hàng đợi hiện tại.
*   Khi hoàn thành:
    *   Lấy ngày hiện tại (`today` định dạng `YYYY-MM-DD`).
    *   Nếu `lastActiveDate === today` -> Không tăng streak (đã học hôm nay rồi).
    *   Nếu `lastActiveDate === yesterday` -> Tăng `streak += 1` và cập nhật `lastActiveDate = today`.
    *   Nếu `lastActiveDate` xa hơn hoặc chưa có -> Thiết lập `streak = 1` và cập nhật `lastActiveDate = today`.

---

## 5. Kế hoạch Kiểm thử (Testing Decisions)

### 5.1. Kiểm thử Thủ công (Manual QA Checklist)
1.  **Kiểm thử Lật thẻ:** Click vào vùng thẻ, xác nhận thẻ xoay 180 độ mượt mà và hiển thị đúng nghĩa tiếng Việt kèm Icon SVG.
2.  **Kiểm thử Chuyển thẻ:** 
    *   Bấm "Đã thuộc" xem thẻ tiếp theo có xuất hiện không, điểm XP ở góc có tăng thêm 10 không.
    *   Bấm "Cần xem lại" 2-3 lần, xác nhận thẻ đó xuất hiện lại ở cuối hàng đợi sau khi đã duyệt qua các thẻ khác.
3.  **Kiểm thử LocalStorage:**
    *   Đóng tab, mở lại trang và xác nhận điểm XP và danh sách từ đã thuộc vẫn được giữ nguyên.
    *   Nhấn nút "Khôi phục mặc định", xác nhận LocalStorage bị xóa và dữ liệu reset về 5 từ mặc định ban đầu.
4.  **Kiểm thử Điều hướng SPA:** Bấm các icon ở Bottom Navigation, kiểm tra xem nội dung màn hình tương ứng có hiển thị chính xác mà không reload trang hay cuộn lệch vị trí.

---

## 6. Nằm ngoài Phạm vi (Out of Scope)
*   **Đồng bộ Cloud Database:** Mọi dữ liệu lưu trữ đều nằm ở LocalStorage phía Client. Việc kết nối cơ sở dữ liệu từ xa (như Supabase) sẽ được thực hiện ở chặng nâng cao (Phần 8-9) của khóa học, không nằm trong PRD này.
*   **Hệ thống phát âm (Text-to-Speech):** Không phát âm thanh đọc từ vựng tự động.
*   **Hệ thống phân chia lớp học và bảng xếp hạng:** Không có tương tác mạng xã hội giữa các học viên.

---

## 7. Tài liệu Hướng dẫn: Lộ trình 5 Prompt Vibe Coding
*(Lưu tệp này lại. Khi bắt đầu phiên làm việc mới, hãy copy lần lượt từng prompt dưới đây và cung cấp cho AI Agent để nâng cấp dự án [starter-template](file:///Users/wanbi/Vibe-Coding-101/starter-template))*

---

### 🚀 PROMPT 1: XÂY DỰNG GIAO DIỆN HỌC THẺ NÂNG CAO (LEARNING CARD UI)
```text
Hãy mở mã nguồn của dự án starter-template để xem cách tổ chức state và layout.
Nhiệm vụ của bạn là nâng cấp cấu trúc giao diện học thẻ:
1. Giao diện Thẻ học (Flashcard):
   - Đặt thẻ ở chính giữa màn hình với hiệu ứng xoay lật 3D mượt mà (Click vào thẻ để xoay lật mặt trước/mặt sau).
   - Thêm hiển thị loại từ (Noun/Verb/Adjective...) ở mặt trước.
   - Thêm hiển thị một Icon SVG dễ thương từ thư viện lucide-react ở mặt sau phù hợp với nghĩa của từ (ví dụ: quả táo cho Apple, con mèo cho Cat...).
2. Logic tương tác phía dưới thẻ:
   - Thêm 2 nút chính: "Cần xem lại" (màu đỏ pastel) và "Đã thuộc" (màu xanh lá pastel).
   - Khi bấm "Đã thuộc": Thẻ hiện tại trượt ra ngoài (slide out), cộng 10 điểm XP và hiển thị thẻ tiếp theo.
   - Khi bấm "Cần xem lại": Thẻ hiện tại được đưa xuống cuối hàng đợi học để người dùng gặp lại ở cuối phiên.
3. Thêm thanh tiến trình (Progress Bar) chạy dọc viền trên hoặc ngay trên thẻ để hiển thị phần trăm từ đã học thuộc trong phiên.
Hãy viết code sạch, giữ nguyên cấu trúc TypeScript và sử dụng Tailwind hoặc CSS tùy theo starter-template.
```

### 🚀 PROMPT 2: TÍCH HỢP LOCALSTORAGE ĐỂ LƯU TIẾN TRÌNH & STREAK
```text
Dựa trên code đã có, hãy bổ sung logic lưu trữ cục bộ LocalStorage:
1. Lưu trữ điểm tích lũy (XP):
   - Mỗi lần bấm "Đã thuộc", điểm XP của người dùng tăng 10 điểm. Điểm này phải được lưu vào LocalStorage dưới key 'lingocard_xp' và hiển thị trên màn hình.
2. Lưu trữ Streak (chuỗi ngày học liên tiếp):
   - Khi người dùng học thuộc tối thiểu 5 từ trong ngày, Streak sẽ tăng lên 1 và lưu vào 'lingocard_streak'.
   - Lưu trữ thêm ngày cuối cùng học 'lingocard_last_date' (YYYY-MM-DD) để so sánh. Nếu hai ngày liên tiếp học thì tăng streak, nếu trùng ngày thì giữ nguyên, nếu cách ngày thì reset streak về 1.
3. Lưu danh sách từ đã thuộc:
   - Lưu ID các từ đã học thuộc hoàn toàn vào mảng 'lingocard_learned_ids' trong LocalStorage.
   - Khi mở lại ứng dụng, bộ lọc sẽ tự động ẩn các từ này đi để người dùng không phải học lại từ đã thuộc, trừ khi họ bấm "Reset".
4. Đảm bảo nút "Khôi phục mặc định" (Reset) hoạt động chính xác bằng cách xóa sạch LocalStorage và nạp lại DEFAULT_CARDS.
```

### 🚀 PROMPT 3: TẠO MÀN HÌNH "KẾT QUẢ BUỔI HỌC" VÀ HIỆU ỨNG PHÁO HOA
```text
Dựa trên code hiện tại, hãy xây dựng màn hình chúc mừng khi hoàn thành phiên học:
1. Logic kích hoạt: Khi hàng đợi từ vựng cần học học xong (không còn từ nào chưa thuộc trong phiên), ứng dụng tự động hiển thị màn hình Chúc mừng (Session Results).
2. Thiết kế giao diện:
   - Một thẻ popup lớn hoặc view toàn màn hình rực rỡ, hiển thị thông điệp "Chúc mừng bạn đã hoàn thành mục tiêu ngày!".
   - Thống kê chi tiết: số từ đã thuộc trong phiên này, tổng số XP đạt được, và Streak ngọn lửa hiện tại.
3. Hiệu ứng pháo hoa:
   - Tích hợp và kích hoạt thư viện `canvas-confetti` thông qua CDN hoặc thư viện npm để tạo hiệu ứng pháo hoa bay lấp lánh khi màn hình chúc mừng hiển thị.
4. Nút hành động: Có nút "Học tiếp" (cho phép bắt đầu học lại các thẻ đã thuộc hoặc học các từ tự tạo thêm) và nút "Quay lại Bảng điều khiển".
```

### 🚀 PROMPT 4: XÂY DỰNG BOTTOM NAVIGATION VÀ CẤU TRÚC SPA
```text
Dựa trên code hiện tại, hãy nâng cấp ứng dụng thành Single Page Application (SPA) mượt mà như app di động:
1. Thêm thanh điều hướng Bottom Navigation Bar ở cạnh dưới màn hình di động. Gồm 3 tab với các icon từ lucide-react:
   - Tab 1: "Bảng điều khiển" (Dashboard)
   - Tab 2: "Học tập" (Learn) - chứa màn hình học thẻ và kết quả đã làm ở các bước trước.
   - Tab 3: "Hồ sơ" (Profile)
2. Logic chuyển tab: Chuyển tab bằng JavaScript (React state) thông qua cơ chế ẩn/hiện div mượt mà có hiệu ứng transition nhẹ.
3. Giao diện Tab "Bảng điều khiển":
   - Banner chào mừng thân thiện, hiển thị ngọn lửa Streak kèm số ngày học và tổng điểm XP.
   - Hiển thị tiến độ học ngày hôm nay dưới dạng vòng tròn hoặc thanh tiến trình.
   - Hiển thị các khối danh mục/bộ thẻ từ vựng (ví dụ: "Từ vựng Vibe Coding", "Từ vựng Tiếng Anh cơ bản") để người dùng nhấp vào bắt đầu học.
```

### 🚀 PROMPT 5: XÂY DỰNG TAB "HỒ SƠ & HUY HIỆU" (PROFILE & ACHIEVEMENTS)
```text
Dựa trên code hiện tại, hãy hoàn thiện tab "Hồ sơ" (Profile) để tối ưu Gamification:
1. Giao diện Tab Hồ sơ:
   - Phần thông tin cá nhân: Cho phép người dùng chỉnh sửa Tên hiển thị (Username) và lưu vào LocalStorage. Hiển thị một avatar minh họa avatar dễ thương.
   - Phần thành tựu: Một danh sách lưới (Grid) hiển thị các "Huy hiệu" (Badges) đã đạt được bao gồm:
     - Huy hiệu 👶 "Người Mới": Mở khóa khi đạt mốc 50 XP đầu tiên.
     - Huy hiệu 🔥 "Kiên Trì": Mở khóa khi đạt streak 3 ngày liên tiếp.
     - Huy hiệu 🎓 "Thông Thái": Mở khóa khi đã thuộc toàn bộ từ vựng mặc định ban đầu.
2. Logic Huy hiệu:
   - Nếu chưa đạt yêu cầu, hiển thị huy hiệu ở dạng mờ (grayscale) kèm chú thích điều kiện mở khóa.
   - Khi đủ điều kiện, tự động đổi màu rực rỡ và thêm hiệu ứng viền lấp lánh để chúc mừng người học.
Hãy kiểm tra kỹ toàn bộ ứng dụng để đảm bảo tất cả các tab hoạt động mượt mà, lưu trữ dữ liệu ổn định và giao diện hiển thị xuất sắc.
```
