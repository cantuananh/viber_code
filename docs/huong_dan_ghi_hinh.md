# Hướng Dẫn Tự Quay Video Demo & Tùy Chỉnh Khi Sửa Giao Diện

Chào bạn! Dưới đây là hướng dẫn chi tiết giúp bạn tự chạy script ghi hình demo, cũng như cách cập nhật lại kịch bản nếu sau này bạn thay đổi giao diện ứng dụng.

---

## 1. Cách tự chạy Script ghi hình trên máy của bạn

Mọi công cụ cần thiết (bao gồm thư viện `playwright` và trình duyệt Chromium) đã được cài đặt sẵn. Để chạy lại hoặc ghi hình phiên bản mới, bạn thực hiện các bước sau:

1. Mở Terminal trên máy tính.
2. Di chuyển vào thư mục `starter-template`:
   ```bash
   cd starter-template
   ```
3. Chạy lệnh kích hoạt script:
   ```bash
   node record-demo.js
   ```
4. **Kết quả**: Trình duyệt sẽ tự động mở ra, thực hiện toàn bộ thao tác nhập liệu, bấm nút, lật thẻ và lưu video thành phẩm định dạng `.webm` vào thư mục `/Users/wanbi/Vibe-Coding-101/starter-template/videos/`.

---

## 2. Cách tùy chỉnh Script khi thay đổi giao diện (UI)

Nếu sau này bạn sửa code ứng dụng LingoCard (ví dụ: đổi tên class, đổi id, thêm nút bấm mới), kịch bản tự động có thể bị lỗi do không tìm thấy thẻ HTML cũ. Bạn chỉ cần sửa file `record-demo.js` tại các vị trí tương ứng:

### A. Thay đổi ô nhập liệu (Input Fields)
Nếu bạn đổi ID của ô nhập tiếng Anh hoặc tiếng Việt:
- **Hiện tại**: `await page.fill('#english', 'AI Agent');`
- **Sửa lại**: Thay `#english` bằng Selector mới của bạn (ví dụ lớp class `.input-eng` hoặc tên thẻ `input[name="english"]`).

### B. Thay đổi nút bấm (Button)
- **Hiện tại**: `await page.click('button.btn-submit');`
- **Sửa lại**: Thay `button.btn-submit` thành Selector của nút mới (ví dụ: `button:has-text("Thêm")` hoặc `#btn-add-card`).

### C. Thay đổi các Thẻ Flashcard (Cards Grid)
- **Hiện tại**: `const firstCard = page.locator('.card-container').first();`
- **Sửa lại**: Nếu bạn đổi class `.card-container` thành `.flashcard-item`, hãy cập nhật thành:
  ```javascript
  const firstCard = page.locator('.flashcard-item').first();
  ```

### E. Thay đổi thời gian chờ (Delay time)
Nếu muốn video diễn ra chậm hơn hoặc nhanh hơn để marketing dễ theo dõi:
- Điều chỉnh tham số trong hàm `await page.waitForTimeout(milliseconds);`.
- Ví dụ: `await page.waitForTimeout(3000);` (chờ 3 giây).

---

## 3. Tuyệt chiêu: Dùng Playwright CodeGen để AI tự viết kịch bản hộ bạn!

Playwright có một tính năng cực kỳ mạnh mẽ tên là **CodeGen** (Trình sinh code tự động). Bạn chỉ cần thao tác bằng tay trên màn hình, công cụ sẽ tự động xuất ra mã nguồn JavaScript tương ứng.

Cách sử dụng:
1. Chạy ứng dụng LingoCard của bạn lên trước (`npm run dev`).
2. Mở một cửa sổ Terminal mới và chạy lệnh:
   ```bash
   npx playwright codegen http://localhost:5173
   ```
3. **Thao tác**: Một cửa sổ trình duyệt và một bảng điều khiển mã nguồn sẽ hiện ra. Bạn chỉ cần click chuột, gõ phím trực tiếp trên ứng dụng.
4. **Kết quả**: Cửa sổ bên cạnh sẽ sinh ra các dòng lệnh `page.click()`, `page.fill()` chính xác 100%. Bạn chỉ cần copy đống code đó dán đè vào phần kịch bản trong file `record-demo.js`.

---

> **Tip**: Việc kết hợp giữa việc tự thiết kế giao diện bằng prompt và dùng `codegen` để sinh mã nguồn test/quay phim là một quy trình làm việc chuẩn chỉnh của một **Vibe Coder thực chiến**!
